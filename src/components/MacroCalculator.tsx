import { useMemo, useState } from "react";
import { Flame, Droplets, ArrowRight } from "lucide-react";

type Sex = "male" | "female";
type Goal = "recomp" | "hypertrophy" | "cut" | "longevity";

const ACTIVITY_LEVELS = [
  { label: "3× Strength / wk", mult: 1.48 },
  { label: "4–5× Hybrid Training", mult: 1.62 },
  { label: "6× High-Volume Athlete", mult: 1.78 },
];

const GOALS: { id: Goal; label: string; delta: number; note: string }[] = [
  { id: "recomp", label: "Body Recomp", delta: -150, note: "High-protein mild deficit to strip fat while building strength." },
  { id: "hypertrophy", label: "Lean Hypertrophy", delta: 275, note: "Controlled surplus for maximal myofibrillar growth with minimal spill." },
  { id: "cut", label: "Performance Cut", delta: -420, note: "Precision fat-loss block preserving force output & lean tissue." },
  { id: "longevity", label: "Longevity Maintenance", delta: 0, note: "Metabolic equilibrium supporting Zone 2, HRV & recovery." },
];

interface MacroCalculatorProps {
  onSendProtocol: (summary: string) => void;
}

export function MacroCalculator({ onSendProtocol }: MacroCalculatorProps) {
  const [unit, setUnit] = useState<"imperial" | "metric">("imperial");
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState(33);
  const [weightLbs, setWeightLbs] = useState(188);
  const [heightIn, setHeightIn] = useState(71); // 5'11"
  const [activityIdx, setActivityIdx] = useState(1);
  const [goal, setGoal] = useState<Goal>("recomp");

  const stats = useMemo(() => {
    const kg = weightLbs * 0.453592;
    const cm = heightIn * 2.54;
    const bmr =
      sex === "male"
        ? 10 * kg + 6.25 * cm - 5 * age + 5
        : 10 * kg + 6.25 * cm - 5 * age - 161;
    const tdee = Math.round(bmr * ACTIVITY_LEVELS[activityIdx].mult);
    const goalMeta = GOALS.find((g) => g.id === goal) || GOALS[0];
    const targetCalories = Math.max(1350, tdee + goalMeta.delta);

    const proteinG = Math.round(weightLbs * (goal === "cut" ? 1.1 : 1.0));
    const fatG = Math.round((targetCalories * 0.26) / 9);
    const remainingKcal = Math.max(200, targetCalories - proteinG * 4 - fatG * 9);
    const carbsG = Math.round(remainingKcal / 4);

    const totalMacroKcal = proteinG * 4 + carbsG * 4 + fatG * 9;
    const proteinPct = Math.round(((proteinG * 4) / totalMacroKcal) * 100);
    const carbsPct = Math.round(((carbsG * 4) / totalMacroKcal) * 100);
    const fatPct = Math.max(1, 100 - proteinPct - carbsPct);
    const waterLiters = (kg * 0.042).toFixed(1);
    const periCarbsG = Math.round(carbsG * 0.22);

    return {
      bmr: Math.round(bmr),
      tdee,
      targetCalories,
      proteinG,
      carbsG,
      fatG,
      proteinPct,
      carbsPct,
      fatPct,
      waterLiters,
      periCarbsG,
      goalMeta,
    };
  }, [sex, age, weightLbs, heightIn, activityIdx, goal]);

  const heightDisplay =
    unit === "imperial"
      ? `${Math.floor(heightIn / 12)}'${heightIn % 12}"`
      : `${Math.round(heightIn * 2.54)} cm`;
  const weightDisplay =
    unit === "imperial" ? `${weightLbs} lb` : `${Math.round(weightLbs * 0.453592)} kg`;

  // SVG Donut ring geometry
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const pLen = (stats.proteinPct / 100) * circumference;
  const cLen = (stats.carbsPct / 100) * circumference;
  const fLen = (stats.fatPct / 100) * circumference;

  const summaryString = `${stats.targetCalories} kcal (${stats.proteinG}g P / ${stats.carbsG}g C / ${stats.fatG}g F) — ${stats.goalMeta.label}`;

  return (
    <section id="macros" className="relative py-24 sm:py-32 border-t hairline bg-[#0A0B0F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
              06 · Metabolic Fueling Lab
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
              Precision <span className="italic text-[#D4AF6A]">TDEE &amp; Macros.</span>
            </h2>
          </div>

          <div className="inline-flex border hairline bg-[#0E0F13] p-1 self-start">
            <button
              type="button"
              onClick={() => setUnit("imperial")}
              className={
                "px-4 py-1.5 font-telemetry text-[11px] uppercase tracking-[0.16em] cursor-pointer " +
                (unit === "imperial" ? "bg-[#D4AF6A] text-[#070709] font-semibold" : "text-[#9A968E]")
              }
            >
              Imperial (lb / ft)
            </button>
            <button
              type="button"
              onClick={() => setUnit("metric")}
              className={
                "px-4 py-1.5 font-telemetry text-[11px] uppercase tracking-[0.16em] cursor-pointer " +
                (unit === "metric" ? "bg-[#D4AF6A] text-[#070709] font-semibold" : "text-[#9A968E]")
              }
            >
              Metric (kg / cm)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Inputs */}
          <div className="lg:col-span-7 border hairline bg-[#0E0F13] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {(["male", "female"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSex(s)}
                  className={
                    "py-2.5 font-telemetry text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer " +
                    (sex === s
                      ? "border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#D4AF6A]"
                      : "border-[#F4F1EA]/12 text-[#9A968E] hover:text-[#F4F1EA]")
                  }
                >
                  {s === "male" ? "Male Physiology" : "Female Physiology"}
                </button>
              ))}
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between font-telemetry text-xs mb-2">
                  <span className="text-[#9A968E] uppercase tracking-[0.16em]">Body Weight</span>
                  <span className="text-[#F4F1EA]">{weightDisplay}</span>
                </div>
                <input
                  type="range"
                  min={100}
                  max={280}
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(Number(e.target.value))}
                  aria-label="Body weight"
                  className="forge-slider"
                />
              </div>

              <div>
                <div className="flex justify-between font-telemetry text-xs mb-2">
                  <span className="text-[#9A968E] uppercase tracking-[0.16em]">Height</span>
                  <span className="text-[#F4F1EA]">{heightDisplay}</span>
                </div>
                <input
                  type="range"
                  min={58}
                  max={82}
                  value={heightIn}
                  onChange={(e) => setHeightIn(Number(e.target.value))}
                  aria-label="Height"
                  className="forge-slider"
                />
              </div>

              <div>
                <div className="flex justify-between font-telemetry text-xs mb-2">
                  <span className="text-[#9A968E] uppercase tracking-[0.16em]">Age</span>
                  <span className="text-[#F4F1EA]">{age} yrs</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={72}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  aria-label="Age"
                  className="forge-slider"
                />
              </div>
            </div>

            <div>
              <span className="block font-telemetry text-[11px] uppercase tracking-[0.18em] text-[#9A968E] mb-2.5">
                Weekly Training Cadence
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ACTIVITY_LEVELS.map((act, idx) => (
                  <button
                    key={act.label}
                    type="button"
                    onClick={() => setActivityIdx(idx)}
                    className={
                      "px-3 py-2.5 text-xs border transition-colors cursor-pointer " +
                      (activityIdx === idx
                        ? "border-[#D4AF6A] bg-[#D4AF6A]/15 text-[#D4AF6A]"
                        : "border-[#F4F1EA]/12 text-[#B8B4AC] hover:border-[#F4F1EA]/30")
                    }
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-telemetry text-[11px] uppercase tracking-[0.18em] text-[#9A968E] mb-2.5">
                Performance Objective
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id)}
                    className={
                      "px-3.5 py-2.5 text-left text-xs border transition-colors cursor-pointer " +
                      (goal === g.id
                        ? "border-[#D4AF6A] bg-[#D4AF6A] text-[#070709] font-semibold"
                        : "border-[#F4F1EA]/12 text-[#D8D4CC] hover:border-[#D4AF6A]/40")
                    }
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Output Telemetry */}
          <div className="lg:col-span-5 border border-[#D4AF6A]/35 bg-[#0E0F13] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-5 border-b hairline">
                <div>
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.22em] text-[#D4AF6A]">
                    Daily Target Intake
                  </span>
                  <p className="font-editorial text-5xl text-[#F4F1EA] mt-1">
                    {stats.targetCalories.toLocaleString()}{" "}
                    <span className="text-xl text-[#9A968E]">kcal</span>
                  </p>
                </div>
                <div className="text-right font-telemetry text-xs text-[#9A968E]">
                  <div>BMR: {stats.bmr}</div>
                  <div>TDEE: {stats.tdee}</div>
                </div>
              </div>

              {/* SVG Macro Ring + Breakdown */}
              <div className="mt-6 flex items-center gap-6">
                <div className="relative w-36 h-36 shrink-0">
                  <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                    <circle cx="70" cy="70" r={radius} fill="none" stroke="rgba(244,241,234,0.08)" strokeWidth="10" />
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="#D4AF6A"
                      strokeWidth="10"
                      strokeDasharray={`${pLen} ${circumference}`}
                      strokeDashoffset={0}
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="#E0633C"
                      strokeWidth="10"
                      strokeDasharray={`${cLen} ${circumference}`}
                      strokeDashoffset={-pLen}
                    />
                    <circle
                      cx="70"
                      cy="70"
                      r={radius}
                      fill="none"
                      stroke="#7D879C"
                      strokeWidth="10"
                      strokeDasharray={`${fLen} ${circumference}`}
                      strokeDashoffset={-(pLen + cLen)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#9A968E]">
                      Split
                    </span>
                    <span className="font-telemetry text-xs text-[#F4F1EA]">
                      {stats.proteinPct}/{stats.carbsPct}/{stats.fatPct}
                    </span>
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs text-[#D8D4CC]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF6A]" />
                      Protein
                    </span>
                    <span className="font-telemetry text-sm text-[#F4F1EA] font-medium">
                      {stats.proteinG}g
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs text-[#D8D4CC]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E0633C]" />
                      Carbohydrates
                    </span>
                    <span className="font-telemetry text-sm text-[#F4F1EA] font-medium">
                      {stats.carbsG}g
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs text-[#D8D4CC]">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#7D879C]" />
                      Dietary Fats
                    </span>
                    <span className="font-telemetry text-sm text-[#F4F1EA] font-medium">
                      {stats.fatG}g
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-xs text-[#A39F96] leading-relaxed">{stats.goalMeta.note}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="border hairline bg-[#070709]/70 p-3.5">
                  <div className="flex items-center gap-1.5 font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                    <Flame className="w-3.5 h-3.5" />
                    Peri-Workout
                  </div>
                  <p className="text-sm text-[#F4F1EA] mt-1">{stats.periCarbsG}g Fast Carbs</p>
                </div>
                <div className="border hairline bg-[#070709]/70 p-3.5">
                  <div className="flex items-center gap-1.5 font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                    <Droplets className="w-3.5 h-3.5" />
                    Hydration
                  </div>
                  <p className="text-sm text-[#F4F1EA] mt-1">{stats.waterLiters} L + Electrolytes</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSendProtocol(summaryString)}
              className="mt-6 w-full py-3.5 bg-[#D4AF6A] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E2C282] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              Attach Protocol to Private Tour
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
