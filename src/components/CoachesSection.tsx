import { COACHES } from "../data/clubData";
import { ArrowUpRight } from "lucide-react";

export function CoachesSection() {
  return (
    <section id="coaches" className="relative py-24 sm:py-32 border-t hairline bg-[#070709]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
              05 · Performance Faculty
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
              Clinical Science. <span className="italic text-[#D4AF6A]">Under the Bar.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A39F96] max-w-md leading-relaxed">
            Every Forge director holds advanced sports-science or clinical credentials alongside
            decades of floor coaching with elite athletes and executives.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COACHES.map((coach) => (
            <article
              key={coach.id}
              className="group border hairline bg-[#0E0F13] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#050507]">
                <img
                  src={coach.image}
                  alt={`${coach.name}, ${coach.title}`}
                  width={840}
                  height={1120}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F13] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                    {coach.credentials}
                  </span>
                  <h3 className="font-editorial text-3xl text-[#F4F1EA] mt-0.5">{coach.name}</h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#D8D4CC] font-medium">
                    {coach.title}
                  </p>
                  <p className="font-telemetry text-[11px] text-[#8E8A82] mt-1">{coach.experience}</p>
                  <p className="mt-4 text-sm text-[#A9A59D] leading-relaxed">{coach.bio}</p>
                </div>

                <div className="mt-6 pt-4 border-t hairline flex items-center justify-between">
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#D4AF6A]">
                    {coach.specialty}
                  </span>
                  <a
                    href="#trial"
                    className="inline-flex items-center gap-1 text-xs text-[#F4F1EA] hover:text-[#D4AF6A] transition-colors"
                  >
                    1:1 Consult
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
