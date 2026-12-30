import { COACHES } from "../data/clubData";
import { ArrowUpRight } from "lucide-react";

export function CoachesSection() {
  return (
    <section id="coaches" className="relative py-24 sm:py-32 border-t hairline bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#8F2C12] mb-3">
              05 · Performance Faculty
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#1C1B19] leading-[1.02]">
              Clinical Science. <span className="italic text-[#8F2C12]">Under the Bar.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5F5B54] max-w-md leading-relaxed">
            Every Forge director holds advanced sports-science or clinical credentials alongside
            decades of floor coaching with elite athletes and executives.
          </p>
        </div>

        {/* Featured coaching lead */}
        <div className="mb-6 grid grid-cols-1 lg:grid-cols-12 border hairline bg-white overflow-hidden">
          <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#EFEAE1]">
            <picture>
              <source
                type="image/avif"
                srcSet="/media/images/coach-featured-480.avif 480w, /media/images/coach-featured.avif 864w"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <source
                type="image/webp"
                srcSet="/media/images/coach-featured-480.webp 480w, /media/images/coach-featured.webp 864w"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <img
                src="/media/images/coach-featured.webp"
                alt="Forge performance coach holding a tablet beside a squat rack in a sunlit studio"
                width={864}
                height={1152}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              />
            </picture>
          </div>
          <div className="lg:col-span-7 p-7 sm:p-12 flex flex-col justify-center">
            <span className="font-telemetry text-[11px] uppercase tracking-[0.22em] text-[#8F2C12]">
              Coaching Lead · Strength &amp; Conditioning
            </span>
            <h3 className="font-editorial text-3xl sm:text-5xl text-[#1C1B19] mt-3 leading-tight">
              Coaching that meets you <span className="italic text-[#8F2C12]">where you are.</span>
            </h3>
            <p className="mt-5 text-sm sm:text-base text-[#5F5B54] leading-relaxed max-w-xl">
              Every new member starts with a one-to-one movement assessment and a plan built around
              their goals, schedule and recovery. Your coach stays with you from the first session
              to every milestone after.
            </p>
            <a
              href="#trial"
              className="mt-7 inline-flex items-center gap-2 self-start px-6 py-3 bg-[#E4572E] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F26B3A] transition-colors"
            >
              Book a Free Assessment
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COACHES.map((coach) => (
            <article
              key={coach.id}
              className="group border hairline bg-[#FFFFFF] overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#E9E3D8]">
                <img
                  src={coach.image}
                  srcSet={`${coach.image.replace(".webp", "-480.webp")} 480w, ${coach.image} 840w`}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  alt={`${coach.name}, ${coach.title}`}
                  width={840}
                  height={1120}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#8F2C12]">
                    {coach.credentials}
                  </span>
                  <h3 className="font-editorial text-3xl text-[#1C1B19] mt-0.5">{coach.name}</h3>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#3B3833] font-medium">
                    {coach.title}
                  </p>
                  <p className="font-telemetry text-[11px] text-[#6E6961] mt-1">{coach.experience}</p>
                  <p className="mt-4 text-sm text-[#5F5B54] leading-relaxed">{coach.bio}</p>
                </div>

                <div className="mt-6 pt-4 border-t hairline flex items-center justify-between">
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#8F2C12]">
                    {coach.specialty}
                  </span>
                  <a
                    href="#trial"
                    className="inline-flex items-center gap-1 text-xs text-[#1C1B19] hover:text-[#8F2C12] transition-colors"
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
