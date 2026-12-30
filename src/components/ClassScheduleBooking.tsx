import { useEffect, useState, type FormEvent } from "react";
import { Calendar, Clock, MapPin, CheckCircle2, X, Loader2 } from "lucide-react";

export interface ClassItem {
  id: string;
  title: string;
  discipline: "Strength" | "Conditioning" | "Mobility" | "Recovery";
  day: string;
  time: string;
  durationMin: number;
  coach: string;
  zone: string;
  intensity: string;
  capacity: number;
  booked: number;
  spotsLeft: number;
  description: string;
}

interface ClassScheduleBookingProps {
  externalDisciplineFilter: string;
  onClearExternalFilter: () => void;
}

const DISCIPLINES = ["All", "Strength", "Conditioning", "Mobility", "Recovery"] as const;

export function ClassScheduleBooking({
  externalDisciplineFilter,
  onClearExternalFilter,
}: ClassScheduleBookingProps) {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [discipline, setDiscipline] = useState<string>("All");
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    confirmationCode: string;
    classTitle: string;
    classTime: string;
    emailSent: boolean;
  } | null>(null);

  useEffect(() => {
    if (externalDisciplineFilter && externalDisciplineFilter !== "All") {
      setDiscipline(externalDisciplineFilter);
    }
  }, [externalDisciplineFilter]);

  const fetchClasses = async () => {
    try {
      const res = await fetch("/api/classes");
      if (!res.ok) throw new Error("Failed to load schedule");
      const data = await res.json();
      setClasses(data.classes || []);
    } catch {
      setClasses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const filtered =
    discipline === "All" ? classes : classes.filter((c) => c.discipline === discipline);

  const handleBook = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedClass) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          classId: selectedClass.id,
          name,
          email,
          phone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to complete booking.");
        return;
      }
      setReceipt({
        confirmationCode: data.booking.confirmationCode,
        classTitle: data.booking.classTitle,
        classTime: data.booking.classTime,
        emailSent: data.booking.emailSent,
      });
      setClasses((prev) =>
        prev.map((c) =>
          c.id === selectedClass.id
            ? { ...c, booked: c.booked + 1, spotsLeft: data.spotsLeft }
            : c
        )
      );
      setName("");
      setEmail("");
      setPhone("");
    } catch {
      setError("Network error while reserving your spot.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="schedule" className="relative py-24 sm:py-32 border-t hairline bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#8F2C12] mb-3">
              03 · Live Small-Group Schedule
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#1C1B19] leading-[1.02]">
              Capped at 12. <span className="italic text-[#8F2C12]">Booked Live.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {DISCIPLINES.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  setDiscipline(d);
                  if (d === "All") onClearExternalFilter();
                }}
                className={
                  "px-4 py-2 font-telemetry text-[11px] uppercase tracking-[0.16em] border transition-colors cursor-pointer " +
                  (discipline === d
                    ? "border-[#E4572E] bg-[#E4572E] text-[#070709] font-semibold"
                    : "border-[#1C1B19]/12 bg-[#FFFFFF] text-[#55514B] hover:border-[#E4572E]/40 hover:text-[#1C1B19]")
                }
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-16 flex items-center justify-center gap-3 text-[#66615A] font-telemetry text-xs uppercase tracking-[0.2em]">
            <Loader2 className="w-4 h-4 animate-spin text-[#8F2C12]" />
            Loading live club capacity…
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((cls) => {
              const full = cls.spotsLeft <= 0;
              return (
                <article
                  key={cls.id}
                  className="group border hairline bg-[#FFFFFF] hover:border-[#E4572E]/45 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="px-2.5 py-1 bg-[#E4572E]/12 border border-[#E4572E]/30 font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#8F2C12]">
                          {cls.discipline}
                        </span>
                        <span className="font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#66615A]">
                          {cls.intensity}
                        </span>
                      </div>
                      <span
                        className={
                          "font-telemetry text-[11px] uppercase tracking-[0.16em] " +
                          (full
                            ? "text-[#8F2C12]"
                            : cls.spotsLeft <= 2
                              ? "text-[#8F2C12]"
                              : "text-[#8F2C12]")
                        }
                      >
                        {full ? "Waitlist Only" : `${cls.spotsLeft} of ${cls.capacity} spots left`}
                      </span>
                    </div>

                    <h3 className="font-editorial text-3xl text-[#1C1B19] group-hover:text-[#8F2C12] transition-colors">
                      {cls.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5F5B54] leading-relaxed">{cls.description}</p>

                    <div className="mt-5 pt-4 border-t hairline grid grid-cols-2 gap-3 font-telemetry text-[11px] text-[#45413B]">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#8F2C12]" />
                        <span>
                          {cls.day} · {cls.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#8F2C12]" />
                        <span>
                          {cls.durationMin} min · {cls.coach}
                        </span>
                      </div>
                      <div className="col-span-2 flex items-center gap-2 text-[#66615A]">
                        <MapPin className="w-3.5 h-3.5 text-[#8F2C12]" />
                        <span>{cls.zone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      disabled={full}
                      onClick={() => {
                        setSelectedClass(cls);
                        setReceipt(null);
                        setError(null);
                      }}
                      className={
                        "w-full py-3 text-xs uppercase tracking-[0.2em] font-semibold transition-colors " +
                        (full
                          ? "bg-[#EAE4DA] text-[#6E6961] cursor-not-allowed"
                          : "bg-[#F1ECE4] border border-[#E4572E]/45 text-[#1C1B19] hover:bg-[#E4572E] hover:text-[#070709] cursor-pointer")
                      }
                    >
                      {full ? "Session Full" : "Reserve Spot"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Live Booking Modal */}
      {selectedClass && (
        <div
          className="fixed inset-0 z-50 bg-[#F7F4EE]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Reserve class spot"
        >
          <div className="relative w-full max-w-md border border-[#E4572E]/40 bg-[#FFFFFF] p-7 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedClass(null)}
              aria-label="Close booking dialog"
              className="absolute top-5 right-5 text-[#66615A] hover:text-[#1C1B19] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {receipt ? (
              <div className="py-3">
                <div className="w-11 h-11 rounded-full bg-[#E4572E]/15 border border-[#E4572E]/50 flex items-center justify-center text-[#8F2C12] mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-telemetry text-[11px] uppercase tracking-[0.22em] text-[#8F2C12]">
                  Booking Confirmed
                </p>
                <h3 className="font-editorial text-3xl text-[#1C1B19] mt-1">{receipt.classTitle}</h3>
                <p className="text-sm text-[#55514B] mt-2">{receipt.classTime}</p>
                <div className="mt-5 p-4 border hairline bg-[#F7F4EE] font-telemetry text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#6E6961]">CODE</span>
                    <span className="text-[#8F2C12] font-semibold">{receipt.confirmationCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6961]">EMAIL DISPATCH</span>
                    <span className="text-[#1C1B19]">
                      {receipt.emailSent ? "Sent via Resend" : "Stored in Club Ledger"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedClass(null)}
                  className="mt-6 w-full py-3 bg-[#E4572E] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F26B3A] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <p className="font-telemetry text-[10px] uppercase tracking-[0.24em] text-[#8F2C12]">
                  Live Seat Reservation
                </p>
                <h3 className="font-editorial text-3xl text-[#1C1B19] mt-1">
                  {selectedClass.title}
                </h3>
                <p className="font-telemetry text-xs text-[#66615A] mt-1">
                  {selectedClass.day} · {selectedClass.time} · {selectedClass.coach}
                </p>

                <form onSubmit={handleBook} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#55514B] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border hairline text-sm text-[#1C1B19] focus:outline-none focus:border-[#E4572E]"
                    />
                  </div>
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#55514B] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@domain.com"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border hairline text-sm text-[#1C1B19] focus:outline-none focus:border-[#E4572E]"
                    />
                  </div>
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#55514B] mb-1.5">
                      Mobile (Optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (604) 555-0192"
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE] border hairline text-sm text-[#1C1B19] focus:outline-none focus:border-[#E4572E]"
                    />
                  </div>

                  {error && <p className="text-xs text-[#E0633C]">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#E4572E] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F26B3A] transition-colors disabled:opacity-60 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    Confirm Reservation
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
