import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MapPin, Clock, Sparkles } from "lucide-react";

interface TrialFooterProps {
  attachedProtocol: string;
}

export function TrialFooter({ attachedProtocol }: TrialFooterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [goal, setGoal] = useState("Strength & Recomposition");
  const [preferredTime, setPreferredTime] = useState("Morning (6–10 AM)");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pass, setPass] = useState<{ passCode: string; emailSent: boolean } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/trials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          goal,
          preferredTime,
          protocolSummary: attachedProtocol || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to issue guest pass.");
        return;
      }
      setPass({ passCode: data.trial.passCode, emailSent: data.trial.emailSent });
      setName("");
      setEmail("");
      setPhone("");
    } catch {
      setError("Network error while submitting your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="trial" className="relative py-24 sm:py-32 border-t hairline bg-[#0A0B0F]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
              08 · Private Walkthrough &amp; 7-Day Pass
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
              Experience the Floor <span className="italic text-[#D4AF6A]">In Person.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#A39F96] leading-relaxed">
              Schedule a private architectural walkthrough, complimentary 1000Hz force-plate screen,
              and full Thermal Suite session with a performance director.
            </p>

            <div className="mt-8 space-y-4 font-telemetry text-xs text-[#C8C4BC]">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF6A]" />
                <span>410 Water Street · Waterfront District</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#D4AF6A]" />
                <span>Daily 5:30 AM – 10:00 PM · Valet Included</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border hairline bg-[#0E0F13] p-6 sm:p-10">
            {pass ? (
              <div className="py-6">
                <div className="w-12 h-12 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/50 flex items-center justify-center text-[#D4AF6A] mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-telemetry text-xs uppercase tracking-[0.22em] text-[#D4AF6A]">
                  Private Guest Pass Issued
                </p>
                <h3 className="font-editorial text-4xl text-[#F4F1EA] mt-1">
                  We Look Forward to Welcoming You.
                </h3>
                <div className="mt-6 p-5 border hairline bg-[#070709] font-telemetry text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#8E8A82]">PASS CODE</span>
                    <span className="text-[#D4AF6A] font-semibold">{pass.passCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8A82]">EMAIL CONFIRMATION</span>
                    <span className="text-[#F4F1EA]">
                      {pass.emailSent ? "Sent via Resend" : "Saved to Concierge Ledger"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPass(null)}
                  className="mt-6 px-6 py-3 border border-[#D4AF6A]/50 text-xs uppercase tracking-[0.2em] text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#070709] cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {attachedProtocol && (
                  <div className="p-3.5 border border-[#D4AF6A]/40 bg-[#D4AF6A]/10 flex items-center gap-2.5 text-xs text-[#F4F1EA]">
                    <Sparkles className="w-4 h-4 text-[#D4AF6A] shrink-0" />
                    <span>
                      Attached Lab Protocol:{" "}
                      <strong className="font-telemetry text-[#D4AF6A]">{attachedProtocol}</strong>
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#B8B4AC] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Morgan Vance"
                      className="w-full px-4 py-3 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#B8B4AC] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="morgan@domain.com"
                      className="w-full px-4 py-3 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#B8B4AC] mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (604) 555-0148"
                      className="w-full px-4 py-3 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#B8B4AC] mb-1.5">
                      Primary Focus
                    </label>
                    <select
                      aria-label="Primary Focus"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                    >
                      <option>Strength &amp; Recomposition</option>
                      <option>VO2 Max &amp; Longevity</option>
                      <option>Mobility &amp; Rehab</option>
                      <option>Thermal Recovery Suite</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#B8B4AC] mb-1.5">
                      Preferred Window
                    </label>
                    <select
                      aria-label="Preferred Window"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                    >
                      <option>Morning (6–10 AM)</option>
                      <option>Midday (11 AM–3 PM)</option>
                      <option>Evening (4–8 PM)</option>
                    </select>
                  </div>
                </div>

                {error && <p className="text-xs text-[#E0633C]">{error}</p>}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#D4AF6A] text-[#070709] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#E2C282] transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Request Private Tour &amp; 7-Day Pass
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="border-t hairline bg-[#050507] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full border border-[#D4AF6A]/50 flex items-center justify-center text-[#D4AF6A] font-editorial text-base">
              F
            </span>
            <span className="font-telemetry text-[11px] uppercase tracking-[0.22em] text-[#B8B4AC]">
              FORGE ATHLETIC CLUB · ARCHITECTURAL PERFORMANCE DEMO
            </span>
          </div>
          <p className="font-telemetry text-[11px] text-[#7F7B73] text-center sm:text-right">
            Crafted by{" "}
            <a
              href="https://clutchscale.com"
              target="_blank"
              rel="noreferrer"
              className="text-[#D4AF6A] underline underline-offset-4 hover:text-[#F4F1EA]"
            >
              ClutchScale AI
            </a>{" "}
            · Fictional Concept Portfolio
          </p>
        </div>
      </footer>
    </>
  );
}
