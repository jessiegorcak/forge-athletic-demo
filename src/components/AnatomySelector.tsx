import { useState, type MouseEvent } from "react";
import { RotateCw, ArrowRight, Activity, Clock, ShieldCheck } from "lucide-react";
import { MUSCLE_GROUPS, type MuscleGroup } from "../data/clubData";

interface AnatomySelectorProps {
  onBookDiscipline: (discipline: MuscleGroup["discipline"]) => void;
}

export function AnatomySelector({ onBookDiscipline }: AnatomySelectorProps) {
  const [view, setView] = useState<"front" | "back">("front");
  const [selectedId, setSelectedId] = useState<string>("chest");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const viewGroups = MUSCLE_GROUPS.filter((m) => m.view === view);
  const selected = MUSCLE_GROUPS.find((m) => m.id === selectedId) || viewGroups[0];

  const handleViewSwitch = (nextView: "front" | "back") => {
    setView(nextView);
    const firstInView = MUSCLE_GROUPS.find((m) => m.view === nextView);
    if (firstInView) setSelectedId(firstInView.id);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 9, ry: nx * 12 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="anatomy" className="relative py-24 sm:py-32 border-t hairline bg-[#070709]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
              01 · Interactive 3D Biomechanical Atlas
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
              Target Every <span className="italic text-[#D4AF6A]">Fiber.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A39F96] max-w-md leading-relaxed">
            Select any muscle group on the anterior or posterior sculptural model to inspect
            biomechanical protocols, tempo prescriptions, and live club sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 3D Sculptural Anatomy Stage */}
          <div className="lg:col-span-5">
            <div className="relative rounded-sm border hairline bg-[#050507] p-4 sm:p-6 overflow-hidden">
              {/* Top Controls */}
              <div className="flex items-center justify-between gap-3 mb-4 relative z-20">
                <div className="inline-flex border hairline bg-[#0D0E12] p-1">
                  <button
                    type="button"
                    onClick={() => handleViewSwitch("front")}
                    className={
                      "px-4 py-1.5 font-telemetry text-[11px] uppercase tracking-[0.18em] transition-colors " +
                      (view === "front"
                        ? "bg-[#D4AF6A] text-[#070709] font-semibold"
                        : "text-[#9A968E] hover:text-[#F4F1EA]")
                    }
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => handleViewSwitch("back")}
                    className={
                      "px-4 py-1.5 font-telemetry text-[11px] uppercase tracking-[0.18em] transition-colors " +
                      (view === "back"
                        ? "bg-[#D4AF6A] text-[#070709] font-semibold"
                        : "text-[#9A968E] hover:text-[#F4F1EA]")
                    }
                  >
                    Posterior
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleViewSwitch(view === "front" ? "back" : "front")}
                  className="inline-flex items-center gap-1.5 font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#D4AF6A] hover:text-[#F4F1EA] transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Rotate 180°
                </button>
              </div>

              {/* 3D Perspective Stage */}
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
                style={{ perspective: "1100px" }}
                className="relative aspect-[3/4] w-full max-w-[420px] mx-auto select-none"
              >
                <div
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transition: tilt.rx === 0 && tilt.ry === 0 ? "transform 0.55s cubic-bezier(0.22,1,0.36,1)" : "transform 0.1s linear",
                  }}
                  className="relative w-full h-full"
                >
                  {/* Subtle Studio Radial Backglow */}
                  <div
                    className="absolute inset-8 rounded-full opacity-35 blur-3xl pointer-events-none"
                    style={{
                      background: "radial-gradient(circle, rgba(212,175,106,0.38) 0%, rgba(224,99,60,0.12) 45%, transparent 72%)",
                    }}
                  />

                  <img
                    src={view === "front" ? "/media/images/anatomy-front.webp" : "/media/images/anatomy-back.webp"}
                    alt={view === "front" ? "Sculptural bronze anatomical front muscle map" : "Sculptural bronze anatomical posterior muscle map"}
                    width={960}
                    height={1280}
                    loading="lazy"
                    className="relative z-10 w-full h-full object-contain pointer-events-none"
                  />

                  {/* Interactive Anatomical Hotspots */}
                  {viewGroups.map((group) => {
                    const isActive = group.id === selected.id;
                    return group.hotspots.map((pt, idx) => (
                      <button
                        key={`${group.id}-${idx}`}
                        type="button"
                        onClick={() => setSelectedId(group.id)}
                        style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                        aria-label={`Select ${group.name}`}
                        className={
                          "absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center " +
                          (isActive
                            ? "w-7 h-7 bg-[#E0633C]/90 text-[#E0633C] ring-2 ring-[#F4F1EA] shadow-[0_0_24px_rgba(224,99,60,0.85)] hotspot-pulse"
                            : "w-5 h-5 bg-[#070709]/80 text-[#D4AF6A] border border-[#D4AF6A]/80 hover:scale-125 hover:bg-[#D4AF6A] hover:text-[#070709]")
                        }
                      >
                        <span
                          className={
                            "rounded-full " +
                            (isActive ? "w-2 h-2 bg-[#F4F1EA]" : "w-1.5 h-1.5 bg-[#D4AF6A]")
                          }
                        />
                      </button>
                    ));
                  })}
                </div>
              </div>

              {/* Quick Muscle Pills */}
              <div className="mt-4 pt-4 border-t hairline flex flex-wrap gap-2">
                {viewGroups.map((g) => {
                  const active = g.id === selected.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedId(g.id)}
                      className={
                        "px-3 py-1.5 font-telemetry text-[11px] uppercase tracking-[0.14em] border transition-colors " +
                        (active
                          ? "border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#D4AF6A]"
                          : "border-[#F4F1EA]/12 text-[#A39F96] hover:border-[#F4F1EA]/30 hover:text-[#F4F1EA]")
                      }
                    >
                      {g.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Selected Muscle Biomechanics & Protocol Panel */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="border hairline bg-[#0E0F13] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b hairline">
                <div>
                  <span className="font-telemetry text-[11px] uppercase tracking-[0.22em] text-[#E0633C]">
                    ACTIVE REGION · {selected.view.toUpperCase()} CHAIN
                  </span>
                  <h3 className="font-editorial text-4xl sm:text-5xl text-[#F4F1EA] mt-1">
                    {selected.name}
                  </h3>
                  <p className="font-telemetry text-xs text-[#9A968E] mt-1">
                    {selected.anatomicalName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookDiscipline(selected.discipline)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4AF6A] text-[#070709] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#E2C282] transition-colors cursor-pointer"
                >
                  Book {selected.discipline} Session
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-6 text-sm sm:text-base text-[#C8C4BC] leading-relaxed">
                {selected.biomechanics}
              </p>

              {/* Telemetry Metadata Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border hairline bg-[#070709]/60 p-4">
                  <div className="flex items-center gap-2 text-[#D4AF6A] mb-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.18em]">Force Focus</span>
                  </div>
                  <p className="text-sm text-[#F4F1EA] font-medium">{selected.forceFocus}</p>
                </div>
                <div className="border hairline bg-[#070709]/60 p-4">
                  <div className="flex items-center gap-2 text-[#D4AF6A] mb-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.18em]">CNS Recovery</span>
                  </div>
                  <p className="text-sm text-[#F4F1EA] font-medium">{selected.recoveryHours}</p>
                </div>
                <div className="border hairline bg-[#070709]/60 p-4">
                  <div className="flex items-center gap-2 text-[#D4AF6A] mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.18em]">Lead Director</span>
                  </div>
                  <p className="text-sm text-[#F4F1EA] font-medium">{selected.coach}</p>
                </div>
              </div>
            </div>

            {/* Prescribed Exercises */}
            <div className="border hairline bg-[#0E0F13] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#D4AF6A]">
                    Signature Program · {selected.programName}
                  </span>
                  <h4 className="font-editorial text-2xl sm:text-3xl text-[#F4F1EA] mt-0.5">
                    Prescribed Lab Movements
                  </h4>
                </div>
                <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#9A968E] hidden sm:inline">
                  TEMPO: ECC-PAUSE-CON-TOP
                </span>
              </div>

              <div className="divide-y divide-[#F4F1EA]/10">
                {selected.exercises.map((ex, i) => (
                  <div key={ex.name} className="py-4 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-telemetry text-xs text-[#D4AF6A]">0{i + 1}</span>
                        <h5 className="text-base font-medium text-[#F4F1EA]">{ex.name}</h5>
                      </div>
                      <div className="flex items-center gap-3 font-telemetry text-xs">
                        <span className="px-2.5 py-0.5 bg-[#D4AF6A]/12 text-[#D4AF6A] border border-[#D4AF6A]/30">
                          {ex.setsReps}
                        </span>
                        <span className="text-[#9A968E]">{ex.tempo}</span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#A39F96] pl-7 leading-relaxed">
                      <span className="text-[#D8D4CC]">{ex.equipment}:</span> {ex.cue}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
