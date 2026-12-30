import { useState, type MouseEvent } from "react";
import { RotateCw, ArrowRight, Activity, Clock, ShieldCheck } from "lucide-react";
import { MUSCLE_GROUPS, type MuscleGroup } from "../data/clubData";

interface AnatomySelectorProps {
  onBookDiscipline: (discipline: MuscleGroup["discipline"]) => void;
}

export function AnatomySelector({ onBookDiscipline }: AnatomySelectorProps) {
  const [view, setView] = useState<"front" | "back">("front");
  const [athlete, setAthlete] = useState<"male" | "female">("male");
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
    <section id="anatomy" className="relative py-24 sm:py-32 border-t hairline bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#8F2C12] mb-3">
              01 · Interactive 3D Biomechanical Atlas
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#1C1B19] leading-[1.02]">
              Target Every <span className="italic text-[#8F2C12]">Fiber.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5F5B54] max-w-md leading-relaxed">
            Hover or tap any muscle group on the anterior or posterior athletic model to inspect
            biomechanical protocols, tempo prescriptions, and live club sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 3D Sculptural Anatomy Stage */}
          <div className="lg:col-span-5">
            <div className="relative rounded-sm border hairline bg-[#E9E3D8] p-4 sm:p-6 overflow-hidden">
              {/* Top Controls */}
              <div className="flex items-center justify-between gap-3 mb-4 relative z-20">
                <div className="inline-flex border hairline bg-[#F3EFE8] p-1">
                  <button
                    type="button"
                    onClick={() => handleViewSwitch("front")}
                    className={
                      "px-4 py-1.5 font-telemetry text-[11px] uppercase tracking-[0.18em] transition-colors " +
                      (view === "front"
                        ? "bg-[#E4572E] text-[#070709] font-semibold"
                        : "text-[#66615A] hover:text-[#1C1B19]")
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
                        ? "bg-[#E4572E] text-[#070709] font-semibold"
                        : "text-[#66615A] hover:text-[#1C1B19]")
                    }
                  >
                    Posterior
                  </button>
                </div>

                <div className="inline-flex items-center gap-2">
                  <div className="inline-flex border hairline bg-[#F3EFE8] p-1">
                    <button
                      type="button"
                      onClick={() => setAthlete("male")}
                      className={
                        "px-2.5 py-1 font-telemetry text-[10px] uppercase tracking-[0.16em] transition-colors " +
                        (athlete === "male"
                          ? "bg-[#1C1B19] text-[#FAF8F4] font-semibold"
                          : "text-[#66615A] hover:text-[#1C1B19]")
                      }
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      onClick={() => setAthlete("female")}
                      className={
                        "px-2.5 py-1 font-telemetry text-[10px] uppercase tracking-[0.16em] transition-colors " +
                        (athlete === "female"
                          ? "bg-[#1C1B19] text-[#FAF8F4] font-semibold"
                          : "text-[#66615A] hover:text-[#1C1B19]")
                      }
                    >
                      Female
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewSwitch(view === "front" ? "back" : "front")}
                    className="inline-flex items-center gap-1 font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#8F2C12] hover:text-[#1C1B19] transition-colors"
                    aria-label="Rotate 180 degrees"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">180°</span>
                  </button>
                </div>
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
                      background: "radial-gradient(circle, rgba(228,87,46,0.30) 0%, rgba(224,99,60,0.12) 45%, transparent 72%)",
                    }}
                  />

                  <img
                    src={
                      athlete === "male"
                        ? view === "front"
                          ? "/media/images/anatomy-front.webp"
                          : "/media/images/anatomy-back.webp"
                        : view === "front"
                          ? "/media/images/anatomy-female-front.webp"
                          : "/media/images/anatomy-female-back.webp"
                    }
                    srcSet={
                      athlete === "male"
                        ? view === "front"
                          ? "/media/images/anatomy-front-600.webp 600w, /media/images/anatomy-front.webp 864w"
                          : "/media/images/anatomy-back-600.webp 600w, /media/images/anatomy-back.webp 864w"
                        : view === "front"
                          ? "/media/images/anatomy-female-front-600.webp 600w, /media/images/anatomy-female-front.webp 864w"
                          : "/media/images/anatomy-female-back-600.webp 600w, /media/images/anatomy-female-back.webp 864w"
                    }
                    sizes="(min-width: 640px) 420px, 90vw"
                    decoding="async"
                    alt={
                      (athlete === "male" ? "Athletic male" : "Athletic female") +
                      (view === "front" ? " anterior muscle selection figure" : " posterior muscle selection figure")
                    }
                    width={864}
                    height={1152}
                    loading="lazy"
                    className="relative z-10 w-full h-full object-contain rounded-xl pointer-events-none"
                  />

                  {/* Interactive Anatomical Hotspots (calibrated for photoreal male & female figures) */}
                  {viewGroups.map((group) => {
                    const isActive = group.id === selected.id;
                    const femaleMap: Record<string, { x: number; y: number }[]> = {
                      chest: [{ x: 45, y: 25.5 }, { x: 55, y: 25.5 }],
                      shoulders: [{ x: 37.5, y: 22.5 }, { x: 62.5, y: 22.5 }],
                      core: [{ x: 50, y: 35 }],
                      arms: [{ x: 36, y: 32 }, { x: 64, y: 32 }],
                      quads: [{ x: 42, y: 60 }, { x: 58, y: 60 }],
                      "upper-back": [{ x: 50, y: 22 }, { x: 43, y: 29 }, { x: 57, y: 29 }],
                      glutes: [{ x: 44, y: 48 }, { x: 56, y: 48 }],
                      hamstrings: [{ x: 42.5, y: 61 }, { x: 57.5, y: 61 }],
                      calves: [{ x: 42, y: 74 }, { x: 58, y: 74 }],
                    };
                    const points = athlete === "female" && femaleMap[group.id] ? femaleMap[group.id] : group.hotspots;
                    return points.map((pt, idx) => (
                      <button
                        key={`${athlete}-${group.id}-${idx}`}
                        type="button"
                        onMouseEnter={() => setSelectedId(group.id)}
                        onClick={() => setSelectedId(group.id)}
                        style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                        aria-label={`Select ${group.name}`}
                        className={
                          "absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 cursor-pointer flex items-center justify-center " +
                          (isActive
                            ? "w-7 h-7 bg-[#E0633C]/90 text-[#E0633C] ring-2 ring-[#1C1B19] shadow-[0_0_24px_rgba(224,99,60,0.85)] hotspot-pulse"
                            : "w-5 h-5 bg-[#F7F4EE]/80 text-[#8F2C12] border border-[#E4572E]/80 hover:scale-125 hover:bg-[#E4572E] hover:text-[#070709]")
                        }
                      >
                        <span
                          className={
                            "rounded-full " +
                            (isActive ? "w-2 h-2 bg-[#FFFFFF]" : "w-1.5 h-1.5 bg-[#E4572E]")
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
                          ? "border-[#E4572E] bg-[#E4572E]/15 text-[#8F2C12]"
                          : "border-[#1C1B19]/12 text-[#5F5B54] hover:border-[#1C1B19]/30 hover:text-[#1C1B19]")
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
            <div className="border hairline bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b hairline">
                <div>
                  <span className="font-telemetry text-[11px] uppercase tracking-[0.22em] text-[#8F2C12]">
                    ACTIVE REGION · {selected.view.toUpperCase()} CHAIN
                  </span>
                  <h3 className="font-editorial text-4xl sm:text-5xl text-[#1C1B19] mt-1">
                    {selected.name}
                  </h3>
                  <p className="font-telemetry text-xs text-[#66615A] mt-1">
                    {selected.anatomicalName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onBookDiscipline(selected.discipline)}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#E4572E] text-[#070709] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#F26B3A] transition-colors cursor-pointer"
                >
                  Book {selected.discipline} Session
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-6 text-sm sm:text-base text-[#45413B] leading-relaxed">
                {selected.biomechanics}
              </p>

              {/* Telemetry Metadata Grid */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border hairline bg-[#F7F4EE]/60 p-4">
                  <div className="flex items-center gap-2 text-[#8F2C12] mb-1.5">
                    <Activity className="w-3.5 h-3.5" />
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.18em]">Force Focus</span>
                  </div>
                  <p className="text-sm text-[#1C1B19] font-medium">{selected.forceFocus}</p>
                </div>
                <div className="border hairline bg-[#F7F4EE]/60 p-4">
                  <div className="flex items-center gap-2 text-[#8F2C12] mb-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.18em]">CNS Recovery</span>
                  </div>
                  <p className="text-sm text-[#1C1B19] font-medium">{selected.recoveryHours}</p>
                </div>
                <div className="border hairline bg-[#F7F4EE]/60 p-4">
                  <div className="flex items-center gap-2 text-[#8F2C12] mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.18em]">Lead Director</span>
                  </div>
                  <p className="text-sm text-[#1C1B19] font-medium">{selected.coach}</p>
                </div>
              </div>
            </div>

            {/* Prescribed Exercises */}
            <div className="border hairline bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#8F2C12]">
                    Signature Program · {selected.programName}
                  </span>
                  <h4 className="font-editorial text-2xl sm:text-3xl text-[#1C1B19] mt-0.5">
                    Prescribed Lab Movements
                  </h4>
                </div>
                <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#66615A] hidden sm:inline">
                  TEMPO: ECC-PAUSE-CON-TOP
                </span>
              </div>

              <div className="divide-y divide-[#1C1B19]/10">
                {selected.exercises.map((ex, i) => (
                  <div key={ex.name} className="py-4 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-telemetry text-xs text-[#8F2C12]">0{i + 1}</span>
                        <h5 className="text-base font-medium text-[#1C1B19]">{ex.name}</h5>
                      </div>
                      <div className="flex items-center gap-3 font-telemetry text-xs">
                        <span className="px-2.5 py-0.5 bg-[#E4572E]/12 text-[#8F2C12] border border-[#E4572E]/30">
                          {ex.setsReps}
                        </span>
                        <span className="text-[#66615A]">{ex.tempo}</span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#5F5B54] pl-7 leading-relaxed">
                      <span className="text-[#3B3833]">{ex.equipment}:</span> {ex.cue}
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
