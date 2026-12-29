import { useState, type MouseEvent } from "react";
import { Compass, Maximize2, Minimize2, Sparkles, Thermometer, Users, Ruler } from "lucide-react";
import { TOUR_SPACES } from "../data/clubData";

export function FacilityTour() {
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(TOUR_SPACES[0].hotspots[0].id);
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const space = TOUR_SPACES[activeSpaceIdx];
  const activeHotspot = space.hotspots.find((h) => h.id === activeHotspotId) || space.hotspots[0];

  const selectSpace = (idx: number) => {
    setActiveSpaceIdx(idx);
    setActiveHotspotId(TOUR_SPACES[idx].hotspots[0].id);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const range = zoomed ? 36 : 14;
    setPan({ x: -nx * range, y: -ny * (range * 0.55) });
  };

  return (
    <section id="facility" className="relative py-24 sm:py-32 border-t hairline bg-[#0A0B0F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
              02 · Architectural Virtual Tour
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
              12,000 sq ft of <span className="italic text-[#D4AF6A]">Quiet Precision.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TOUR_SPACES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => selectSpace(idx)}
                className={
                  "px-4 py-2.5 font-telemetry text-[11px] uppercase tracking-[0.16em] border transition-all cursor-pointer " +
                  (idx === activeSpaceIdx
                    ? "border-[#D4AF6A] bg-[#D4AF6A] text-[#070709] font-semibold"
                    : "border-[#F4F1EA]/12 bg-[#0E0F13] text-[#B8B4AC] hover:border-[#D4AF6A]/50 hover:text-[#F4F1EA]")
                }
              >
                0{idx + 1} · {s.name.replace("The ", "")}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Panoramic Viewport */}
        <div className="border hairline bg-[#050507] overflow-hidden">
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setPan({ x: 0, y: 0 })}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden select-none"
          >
            <div
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomed ? 1.18 : 1.04})`,
                transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative w-full h-full"
            >
              <img
                key={space.id}
                src={space.image}
                alt={`${space.name} — ${space.subtitle}`}
                width={1600}
                height={900}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-[#070709]/35 pointer-events-none" />

              {/* Spatial Equipment Hotspots */}
              {space.hotspots.map((hs, idx) => {
                const active = hs.id === activeHotspot.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => setActiveHotspotId(hs.id)}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    aria-label={`Inspect ${hs.title}`}
                    className={
                      "absolute -translate-x-1/2 -translate-y-1/2 z-20 flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full px-3.5 py-2 backdrop-blur-md border transition-all cursor-pointer " +
                      (active
                        ? "bg-[#D4AF6A] text-[#070709] border-[#F4F1EA] shadow-[0_0_28px_rgba(212,175,106,0.65)] scale-105"
                        : "bg-[#070709]/75 text-[#F4F1EA] border-[#D4AF6A]/60 hover:bg-[#D4AF6A]/25")
                    }
                  >
                    <span className="font-telemetry text-[10px] font-semibold">0{idx + 1}</span>
                    <span className="hidden sm:inline text-[11px] font-medium whitespace-nowrap">
                      {hs.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Top HUD Bar */}
            <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between gap-3 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#070709]/75 backdrop-blur-md border hairline font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                <Compass className="w-3.5 h-3.5" />
                <span>Interactive Pan · Drag or Move</span>
              </div>
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 px-3.5 py-2 bg-[#070709]/75 backdrop-blur-md border hairline font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#F4F1EA] hover:border-[#D4AF6A] transition-colors cursor-pointer"
              >
                {zoomed ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                {zoomed ? "1.0× View" : "1.2× Inspect"}
              </button>
            </div>

            {/* Bottom Floating Hotspot Detail Card */}
            <div className="hidden md:block absolute bottom-5 left-5 z-30 max-w-md bg-[#070709]/88 backdrop-blur-xl border border-[#D4AF6A]/35 p-5">
              <div className="flex items-center gap-2 font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeHotspot.spec}</span>
              </div>
              <h3 className="font-editorial text-2xl text-[#F4F1EA] mt-1">{activeHotspot.title}</h3>
              <p className="mt-1.5 text-xs text-[#C4C0B8] leading-relaxed">{activeHotspot.detail}</p>
            </div>
          </div>

          {/* Mobile Hotspot Detail + Room Specs Bar */}
          <div className="p-6 sm:p-8 bg-[#0E0F13] border-t hairline">
            <div className="md:hidden mb-6 pb-5 border-b hairline">
              <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                {activeHotspot.spec}
              </span>
              <h3 className="font-editorial text-2xl text-[#F4F1EA] mt-1">{activeHotspot.title}</h3>
              <p className="mt-1 text-xs text-[#C4C0B8] leading-relaxed">{activeHotspot.detail}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6">
                <p className="font-telemetry text-[11px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                  {space.subtitle}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F4F1EA] mt-1">
                  {space.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#A9A59D] leading-relaxed">
                  {space.description}
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-3 gap-3 sm:gap-4">
                <div className="border hairline bg-[#070709]/60 p-4">
                  <Ruler className="w-4 h-4 text-[#D4AF6A] mb-2" />
                  <span className="block font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#8E8A82]">
                    Footprint
                  </span>
                  <span className="block text-sm text-[#F4F1EA] font-medium mt-0.5">
                    {space.areaSqFt}
                  </span>
                </div>
                <div className="border hairline bg-[#070709]/60 p-4">
                  <Thermometer className="w-4 h-4 text-[#D4AF6A] mb-2" />
                  <span className="block font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#8E8A82]">
                    Climate
                  </span>
                  <span className="block text-sm text-[#F4F1EA] font-medium mt-0.5">
                    {space.climate}
                  </span>
                </div>
                <div className="border hairline bg-[#070709]/60 p-4">
                  <Users className="w-4 h-4 text-[#D4AF6A] mb-2" />
                  <span className="block font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#8E8A82]">
                    Cap
                  </span>
                  <span className="block text-sm text-[#F4F1EA] font-medium mt-0.5">
                    {space.capacity}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
