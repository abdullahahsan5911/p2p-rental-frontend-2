import { useNavigate } from "react-router";
import { Shield, CheckCircle, AlertTriangle, Phone, Lock } from "lucide-react";

const TIPS = [
  { icon: Shield, title: "Verify before you book", body: "Only rent from users with a Trust Score of 80+. Look for the verified badge and read recent reviews before confirming a booking." },
  { icon: CheckCircle, title: "Meet in safe locations", body: "Always arrange item handoffs in public places during daylight hours. Good options include coffee shops, library lobbies, or well-lit parking lots." },
  { icon: Lock, title: "Use in-app payments only", body: "Never pay outside the RentConnect platform. All legitimate transactions are processed through our secure escrow system, which protects both parties." },
  { icon: AlertTriangle, title: "Inspect items at handoff", body: "Thoroughly inspect items when you pick them up and document their condition with photos. Confirm pickup in the app before leaving the meeting point." },
];

const IDENTITY_STEPS = [
  { step: "01", title: "Government ID", body: "Upload a clear photo of your driver's license or passport." },
  { step: "02", title: "Selfie verification", body: "Take a real-time selfie to match against your ID photo." },
  { step: "03", title: "AI review", body: "Our system checks for authenticity and matches your ID within seconds." },
  { step: "04", title: "Badge awarded", body: "Receive the 'ID Verified' badge on your profile, boosting renter confidence." },
];

export function SafetyPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-16">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <Shield size={26} className="text-primary" />
          </div>
          <h1 className="text-[clamp(1.6rem,4vw,2.4rem)] font-bold text-foreground mb-3">Your safety is our priority</h1>
          <p className="text-muted-foreground max-w-lg mx-auto">RentConnect is built on trust. Here's how we keep the community safe — and how you can protect yourself.</p>
        </div>
      </section>

      <div className="max-w-[900px] mx-auto px-6 lg:px-8 py-16">
        {/* Safety tips */}
        <h2 className="text-[1.15rem] font-bold text-foreground mb-6">Safety tips for renters & owners</h2>
        <div className="grid sm:grid-cols-2 gap-5 mb-16">
          {TIPS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-card border border-border rounded-2xl p-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Icon size={18} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{title}</h3>
              <p className="text-[13px] text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        {/* Identity verification */}
        <h2 className="text-[1.15rem] font-bold text-foreground mb-6">Identity verification</h2>
        <div className="bg-card border border-border rounded-2xl p-6 mb-16">
          <p className="text-muted-foreground text-sm mb-6">All users can optionally verify their identity to increase trust. Verified users get prioritised in search results and are more likely to have booking requests accepted.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {IDENTITY_STEPS.map((s) => (
              <div key={s.step} className="text-center">
                <div className="text-[2rem] font-black text-primary/20 mb-1">{s.step}</div>
                <div className="font-semibold text-foreground text-sm mb-1">{s.title}</div>
                <div className="text-[12px] text-muted-foreground">{s.body}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Escrow */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded-2xl p-6 mb-12">
          <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lock size={16} className="text-primary" /> Payment protection with Escrow
          </h3>
          <p className="text-[13px] text-muted-foreground">
            All rental payments are held securely in escrow and only released to the owner once the renter confirms successful pickup. Security deposits are returned to renters within 48 hours of return confirmation, provided no damage was reported.
          </p>
        </div>

        {/* Emergency */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-2xl p-6 mb-12">
          <h3 className="font-semibold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
            <Phone size={16} /> Emergency & urgent disputes
          </h3>
          <p className="text-[13px] text-red-700/70 dark:text-red-400/70 mb-3">
            If you feel unsafe or are involved in an urgent dispute, contact our Trust & Safety team immediately.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+18001234567" className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-xl hover:bg-red-700 transition-colors">
              <Phone size={13} /> +1 800 123 4567
            </a>
            <button onClick={() => navigate("/contact")} className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-700 dark:text-red-400 text-sm font-semibold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
              Report an incident
            </button>
          </div>
        </div>

        {/* FAQ CTA */}
        <div className="text-center">
          <h3 className="font-semibold text-foreground mb-2">Have more questions?</h3>
          <p className="text-sm text-muted-foreground mb-4">Check our FAQ for answers to common safety questions.</p>
          <button onClick={() => navigate("/faq")} className="px-6 py-2.5 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-accent transition-colors">
            View FAQ
          </button>
        </div>
      </div>
    </div>
  );
}
