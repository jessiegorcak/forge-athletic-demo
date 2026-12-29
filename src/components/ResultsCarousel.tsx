import { useState } from "react";
import { ChevronLeft, ChevronRight, TrendingUp } from "lucide-react";
import { TRANSFORMATION_CASES } from "../data/clubData";

export function ResultsCarousel() {
  const [index, setIndex] = useState(0);
  const current = TRANSFORMATION_CASES[index];

  const prev = () => setIndex((i) => (i - 1 + TRANSFORMATION_CASES.length) % TRANSFORMATION_CASES.length);
  const next = () => setIndex((i) => (i + 1) % TRANSFORMATION_CASES.length);

  return (
    <section id="results" className="relative py-24 sm:py-32 border-t hairline bg-[#0A0B0F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
              04 · Verified Biometric Outcomes
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
              Measured <span className="italic text-[#D4AF6A]">Transformations.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-telemetry text-xs text-[#9A968E] mr-2">
              0{index + 1} / 0{TRANSFORMATION_CASES.length}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous member result"
              className="w-11 h-11 border hairline bg-[#0E0F13] flex items-center justify-center text-[#F4F1EA] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next member result"
              className="w-11 h-11 border hairline bg-[#0E0F13] flex items-center justify-center text-[#F4F1EA] hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border hairline bg-[#0E0F13] overflow-hidden">
          {/* Editorial Photo */}
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[320px] bg-[#070709] overflow-hidden">
            <img
              key={current.id}
              src={current.image}
              alt={`${current.memberName} — ${current.program}`}
              width={1200}
              height={900}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#D4AF6A]">
                  {current.duration} Protocol
                </p>
                <p className="font-editorial text-3xl text-[#F4F1EA]">{current.memberName}</p>
                <p className="text-xs text-[#B8B4AC]">{current.role}</p>
              </div>
              <span className="px-3 py-1 bg-[#070709]/80 border border-[#D4AF6A]/40 font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                DEXA + Lab Verified
              </span>
            </div>
          </div>

          {/* Outcome Telemetry */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 font-telemetry text-[11px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                <TrendingUp className="w-3.5 h-3.5" />
                {current.program}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#F4F1EA] mt-3 leading-tight">
                {current.headline}
              </h3>
              <blockquote className="mt-5 text-sm sm:text-base text-[#B8B4AC] leading-relaxed italic border-l-2 border-[#D4AF6A]/50 pl-4">
                “{current.quote}”
              </blockquote>
            </div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {current.metrics.map((m) => (
                <div key={m.label} className="border hairline bg-[#070709]/70 p-4">
                  <span className="block font-telemetry text-[10px] uppercase tracking-[0.14em] text-[#8E8A82]">
                    {m.label}
                  </span>
                  <span className="block font-editorial text-2xl sm:text-3xl text-[#D4AF6A] mt-1">
                    {m.delta}
                  </span>
                  <span className="block font-telemetry text-[10px] text-[#B8B4AC] mt-1">
                    {m.before} → {m.after}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
