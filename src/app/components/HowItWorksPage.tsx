import { useNavigate } from "react-router";
import {
  Search, MessageSquare, Star, ShieldCheck, CreditCard,
  Handshake, ChevronRight, CheckCircle2, Lock, Headphones,
  BadgeCheck, ArrowRight,
} from "lucide-react";

const STEPS = [
  {
    icon: Search,
    step: "01",
    title: "Discover & Filter",
    desc: "Search thousands of verified listings by category, location, price range, availability, and Trust Score. Use map view to find items nearby.",
    tips: ["Browse by category or keyword", "Filter by price, date & trust score", "Use map view for local items"],
  },
  {
    icon: MessageSquare,
    step: "02",
    title: "Request & Chat",
    desc: "Send a booking request to the owner. Chat directly through our platform to confirm details, arrange pickup, and ask questions.",
    tips: ["Message owner before booking", "Confirm pickup / delivery details", "All communication stays on-platform"],
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Pay Securely",
    desc: "Payment is held in escrow until the rental is confirmed. You're never charged until the owner accepts, and you're protected if anything goes wrong.",
    tips: ["Escrow holds payment until confirmed", "Multiple payment methods accepted", "Full refund if listing doesn't match"],
  },
  {
    icon: Handshake,
    step: "04",
    title: "Rent & Return",
    desc: "Pick up the item, enjoy your rental, and return it in the same condition. Owners release the escrow once the item is safely returned.",
    tips: ["Document item condition at pickup", "Communicate any issues immediately", "Return on the agreed date & time"],
  },
  {
    icon: Star,
    step: "05",
    title: "Rate & Review",
    desc: "After each rental, both renter and owner leave verified ratings. Reviews build your Trust Score — the foundation of your RentConnect reputation.",
    tips: ["Ratings are visible and verified", "Good reviews earn badges & bonuses", "Build Trust Score over time"],
  },
];

const TRUST_PILLARS = [
  { icon: ShieldCheck, title: "Identity Verified", desc: "Every owner goes through multi-step ID verification before listing anything." },
  { icon: Lock, title: "Escrow Payments", desc: "Your money is held safely until the rental is completed without dispute." },
  { icon: BadgeCheck, title: "Trust Score System", desc: "A transparent 0–100 score built from verifications, reviews, and rental history." },
  { icon: Headphones, title: "24/7 Support", desc: "Real support agents available around the clock to resolve any issue fast." },
];

export function HowItWorksPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary text-[12px] font-medium uppercase tracking-[0.04em] text-muted-foreground mb-6">
            The Process
          </span>
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold text-foreground mb-4 leading-tight">
            Renting made <span className="text-primary">simple & safe</span>
          </h1>
          <p className="text-[16px] text-muted-foreground max-w-xl mx-auto mb-8">
            RentConnect connects verified owners with trusted renters in 5 straightforward steps — backed by escrow payments and a community trust system.
          </p>
          <button
            onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors"
          >
            Start Browsing <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="space-y-12">
          {STEPS.map(({ icon: Icon, step, title, desc, tips }, i) => (
            <div key={step} className={`grid md:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[12px] font-semibold text-muted-foreground uppercase tracking-widest">{step}</span>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <h2 className="text-[1.75rem] font-bold text-foreground mb-3">{title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{desc}</p>
                <ul className="space-y-2">
                  {tips.map((tip) => (
                    <li key={tip} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 size={15} className="text-primary shrink-0" /> {tip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`rounded-2xl bg-card border border-border p-12 flex items-center justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Icon size={44} className="text-primary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-[1.75rem] font-bold text-foreground mb-2">Built on trust</h2>
            <p className="text-muted-foreground">Every feature exists to keep renters and owners safe.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_PILLARS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-xl border border-border bg-background p-6">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-[1.75rem] font-bold text-foreground mb-3">Ready to get started?</h2>
        <p className="text-muted-foreground mb-8">Join thousands of people already renting smarter.</p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button onClick={() => navigate("/register")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors">
            Create Free Account <ChevronRight size={15} />
          </button>
          <button onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-accent transition-colors">
            Explore Listings
          </button>
        </div>
      </section>
    </div>
  );
}
