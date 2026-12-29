import { useState, type FormEvent } from "react";
import { Check, Lock, CreditCard, X, CheckCircle2, Loader2 } from "lucide-react";
import { MEMBERSHIP_TIERS, type MembershipTier } from "../data/clubData";

export function MembershipCheckout() {
  const [activeTier, setActiveTier] = useState<MembershipTier | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    receiptId: string;
    tierName: string;
    monthlyPrice: number;
    cardLast4: string;
    emailSent: boolean;
  } | null>(null);

  const fillTestCard = () => {
    setCardNumber("4242 4242 4242 4242");
    setExpiry("12 / 29");
    setCvc("424");
  };

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeTier) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/memberships", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tierId: activeTier.id,
          tierName: activeTier.name,
          monthlyPrice: activeTier.price,
          name,
          email,
          cardLast4: cardNumber.replace(/\D/g, "").slice(-4) || "4242",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Checkout could not be completed.");
        return;
      }
      setReceipt({
        receiptId: data.membership.receiptId,
        tierName: data.membership.tierName,
        monthlyPrice: data.membership.monthlyPrice,
        cardLast4: data.membership.cardLast4,
        emailSent: data.membership.emailSent,
      });
    } catch {
      setError("Network error while processing test checkout.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="membership" className="relative py-24 sm:py-32 border-t hairline bg-[#070709]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="font-telemetry text-xs uppercase tracking-[0.26em] text-[#D4AF6A] mb-3">
            07 · Membership Allocation
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl font-normal text-[#F4F1EA] leading-[1.02]">
            Strictly Capped at <span className="italic text-[#D4AF6A]">250 Athletes.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A39F96]">
            No crowded racks. No wait times for the cold plunge. Instant test-mode membership
            reservation below with zero real card charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {MEMBERSHIP_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={
                "p-7 sm:p-8 flex flex-col justify-between border transition-all " +
                (tier.featured
                  ? "border-[#D4AF6A]/65 bg-gradient-to-b from-[#15151B] to-[#0D0E12] shadow-[0_0_50px_rgba(212,175,106,0.08)]"
                  : "hairline bg-[#0E0F13]")
              }
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]">
                    {tier.featured ? "Most Selected" : "Founding Roster"}
                  </span>
                  <span className="font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#9A968E]">
                    {tier.spotsRemaining} spots left
                  </span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F4F1EA]">{tier.name}</h3>
                <p className="text-xs text-[#A39F96] mt-1">{tier.tagline}</p>

                <div className="mt-6 pb-6 border-b hairline flex items-baseline gap-1.5">
                  <span className="font-editorial text-5xl text-[#F4F1EA]">
                    ${tier.price.toLocaleString()}
                  </span>
                  <span className="font-telemetry text-xs text-[#9A968E]">/ month</span>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-sm text-[#C8C4BC]">
                      <Check className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTier(tier);
                  setReceipt(null);
                  setError(null);
                }}
                className={
                  "mt-8 w-full py-3.5 text-xs uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer " +
                  (tier.featured
                    ? "bg-[#D4AF6A] text-[#070709] hover:bg-[#E2C282]"
                    : "border border-[#D4AF6A]/45 text-[#F4F1EA] hover:bg-[#D4AF6A] hover:text-[#070709]")
                }
              >
                Reserve {tier.name}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Stripe Test-Mode Style Checkout Modal */}
      {activeTier && (
        <div
          className="fixed inset-0 z-50 bg-[#070709]/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Membership test-mode checkout"
        >
          <div className="relative w-full max-w-lg border border-[#D4AF6A]/45 bg-[#0E0F13] p-7 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveTier(null)}
              aria-label="Close checkout"
              className="absolute top-5 right-5 text-[#9A968E] hover:text-[#F4F1EA] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {receipt ? (
              <div className="py-3">
                <div className="w-11 h-11 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/50 flex items-center justify-center text-[#D4AF6A] mb-5">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="font-telemetry text-[11px] uppercase tracking-[0.22em] text-[#D4AF6A]">
                  Stripe Test-Mode Complete · No Charge Made
                </p>
                <h3 className="font-editorial text-3xl text-[#F4F1EA] mt-1">
                  Welcome to {receipt.tierName}
                </h3>
                <div className="mt-5 p-4 border hairline bg-[#070709] font-telemetry text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#8E8A82]">RECEIPT ID</span>
                    <span className="text-[#D4AF6A]">{receipt.receiptId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8A82]">MONTHLY RATE</span>
                    <span className="text-[#F4F1EA]">${receipt.monthlyPrice}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8A82]">TEST CARD</span>
                    <span className="text-[#F4F1EA]">•••• {receipt.cardLast4}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8A82]">EMAIL RECEIPT</span>
                    <span className="text-[#F4F1EA]">
                      {receipt.emailSent ? "Dispatched via Resend" : "Recorded in Backend"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTier(null)}
                  className="mt-6 w-full py-3 bg-[#D4AF6A] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold cursor-pointer"
                >
                  Return to Club
                </button>
              </div>
            ) : (
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF6A]/15 border border-[#D4AF6A]/40 font-telemetry text-[10px] uppercase tracking-[0.18em] text-[#D4AF6A] mb-3">
                  <Lock className="w-3 h-3" />
                  Stripe Test Mode · Simulated Checkout (Zero Real Charge)
                </div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b hairline">
                  <div>
                    <h3 className="font-editorial text-3xl text-[#F4F1EA]">{activeTier.name}</h3>
                    <p className="text-xs text-[#9A968E]">{activeTier.tagline}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-editorial text-3xl text-[#D4AF6A]">
                      ${activeTier.price}
                    </span>
                    <span className="block font-telemetry text-[10px] text-[#9A968E]">PER MONTH</span>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#B8B4AC] mb-1">
                        Member Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jordan Ellis"
                        className="w-full px-3.5 py-2.5 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                      />
                    </div>
                    <div>
                      <label className="block font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#B8B4AC] mb-1">
                        Email for Receipt
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan@domain.com"
                        className="w-full px-3.5 py-2.5 bg-[#070709] border hairline text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                      />
                    </div>
                  </div>

                  <div className="border hairline bg-[#070709] p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 font-telemetry text-[10px] uppercase tracking-[0.16em] text-[#B8B4AC]">
                        <CreditCard className="w-3.5 h-3.5 text-[#D4AF6A]" />
                        Test Card Details
                      </span>
                      <button
                        type="button"
                        onClick={fillTestCard}
                        className="font-telemetry text-[10px] uppercase tracking-[0.14em] text-[#D4AF6A] hover:underline cursor-pointer"
                      >
                        Auto-Fill 4242 Test Card
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-3 py-2 bg-[#0E0F13] border hairline font-telemetry text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={expiry}
                        onChange={(e) => setExpiry(e.target.value)}
                        placeholder="MM / YY"
                        className="w-full px-3 py-2 bg-[#0E0F13] border hairline font-telemetry text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                      />
                      <input
                        type="text"
                        required
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value)}
                        placeholder="CVC"
                        className="w-full px-3 py-2 bg-[#0E0F13] border hairline font-telemetry text-sm text-[#F4F1EA] focus:outline-none focus:border-[#D4AF6A]"
                      />
                    </div>
                  </div>

                  {error && <p className="text-xs text-[#E0633C]">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-[#D4AF6A] text-[#070709] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E2C282] transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    Complete Test-Mode Reservation (${activeTier.price}/mo)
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
