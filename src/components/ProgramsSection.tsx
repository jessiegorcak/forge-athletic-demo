import { ArrowRight } from "lucide-react";

interface ProgramsSectionProps {
  onBookDiscipline: (discipline: string) => void;
}

const PROGRAMS = [
  {
    id: "strength",
    discipline: "Strength",
    name: "Strength & Power",
    tag: "Barbell · Kettlebell · Hypertrophy",
    copy: "Build real strength with coached barbell and kettlebell sessions, tracked rep by rep.",
    image: "/media/images/program-strength",
    small: 480,
    width: 864,
    height: 1152,
    alt: "Athlete holding a kettlebell in a goblet squat in a sunlit studio",
  },
  {
    id: "conditioning",
    discipline: "Conditioning",
    name: "Conditioning & Speed",
    tag: "Sprints · Sleds · Zone 2",
    copy: "Sprint, sled and aerobic engine work on our 40-metre turf runway.",
    image: "/media/images/program-conditioning",
    small: 576,
    width: 1152,
    height: 864,
    alt: "Athlete sprinting on a bright indoor turf track",
  },
  {
    id: "mobility",
    discipline: "Mobility",
    name: "Mobility & Recovery",
    tag: "Mobility · Sauna · Cold Plunge",
    copy: "Move better and recover faster with guided mobility and contrast therapy.",
    image: "/media/images/program-mobility",
    small: 576,
    width: 1152,
    height: 864,
    alt: "Athlete stretching on a mat in a sunlit recovery studio",
  },
];

export function ProgramsSection({ onBookDiscipline }: ProgramsSectionProps) {
  return (
    <section id="programs" className="relative py-24 sm:py-32 border-t hairline bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#8F2C12] mb-3">
              Programs &amp; Classes
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#1C1B19] leading-[1.02]">
              Train With Purpose. <span className="italic text-[#8F2C12]">Move With Joy.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5F5B54] max-w-md leading-relaxed">
            Small-group classes and personal coaching across strength, conditioning and recovery,
            all led by our performance coaches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROGRAMS.map((p) => (
            <article
              key={p.id}
              className="group bg-white border hairline overflow-hidden flex flex-col shadow-[0_18px_40px_-28px_rgba(28,27,25,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFEAE1]">
                <picture>
                  <source
                    type="image/avif"
                    srcSet={p.image + "-" + p.small + ".avif  " + p.small + "w, " + p.image + ".avif " + p.width + "w"}
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <source
                    type="image/webp"
                    srcSet={p.image + "-" + p.small + ".webp " + p.small + "w, " + p.image + ".webp " + p.width + "w"}
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <img
                    src={p.image + ".webp"}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-700"
                  />
                </picture>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#8F2C12]">
                    {p.tag}
                  </span>
                  <h3 className="font-editorial text-3xl text-[#1C1B19] mt-1">{p.name}</h3>
                  <p className="mt-3 text-sm text-[#5F5B54] leading-relaxed">{p.copy}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookDiscipline(p.discipline)}
                  className="mt-6 inline-flex items-center gap-2 self-start text-xs uppercase tracking-[0.18em] font-semibold text-[#1C1B19] border-b border-[#E4572E]/60 pb-1 hover:text-[#8F2C12] transition-colors cursor-pointer"
                >
                  See {p.discipline} Classes
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
