import { useNavigate } from "react-router";
import { Users, Globe, ShieldCheck, TrendingUp, ArrowRight, Star } from "lucide-react";

const TEAM = [
  { name: "Alicia Monroe", role: "CEO & Co-founder", avatar: "AM", bio: "Former Airbnb product lead. Passionate about building trust in peer-to-peer markets." },
  { name: "Raj Patel", role: "CTO & Co-founder", avatar: "RP", bio: "Ex-Google engineer. Built the Trust Score system from the ground up." },
  { name: "Sofia Chen", role: "Head of Safety", avatar: "SC", bio: "Previously fraud prevention at Stripe. Keeps every transaction clean." },
  { name: "Marcus Obi", role: "Head of Community", avatar: "MO", bio: "Grew Fat Llama's user base to 200k. Now scaling RentConnect globally." },
];

const VALUES = [
  { icon: ShieldCheck, title: "Trust First", desc: "Every design decision starts with the question: does this make users safer?" },
  { icon: Users, title: "Community Driven", desc: "We are the people who use the platform — owners, renters, and neighbours." },
  { icon: Globe, title: "Access Over Ownership", desc: "Things should be used, not stored. We make it easy to share what you own." },
  { icon: TrendingUp, title: "Transparent Growth", desc: "No hidden fees, no dark patterns. We grow when you grow." },
];

const STATS = [
  { value: "120,000+", label: "Registered Users" },
  { value: "42,000+", label: "Verified Listings" },
  { value: "98.7%", label: "Dispute-free Rentals" },
  { value: "62", label: "Cities Covered" },
];

export function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary text-[12px] font-medium uppercase tracking-[0.04em] text-muted-foreground mb-6">
              Our Story
            </span>
            <h1 className="text-[clamp(2rem,4vw,3rem)] font-bold text-foreground mb-4 leading-tight">
              We believe things should be <span className="text-primary">shared, not stored.</span>
            </h1>
            <p className="text-[16px] text-muted-foreground leading-relaxed mb-8">
              RentConnect was founded in 2022 with one idea: your neighbours already have what you need. Drills, cameras, kayaks, camping gear — it's all sitting in garages. We built the infrastructure to make sharing it safe, simple, and financially worthwhile for everyone.
            </p>
            <button onClick={() => navigate("/explore")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors">
              Explore Listings <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-background">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-[2.5rem] font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-[1.75rem] font-bold text-foreground mb-2">What drives us</h2>
          <p className="text-muted-foreground">Four values that shape every product decision we make.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-[1.75rem] font-bold text-foreground mb-2">The team</h2>
            <p className="text-muted-foreground">People who left bigger companies to build something that matters.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="rounded-xl border border-border bg-background p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                  {member.avatar}
                </div>
                <h3 className="font-semibold text-foreground">{member.name}</h3>
                <p className="text-[12px] text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 max-w-[1200px] mx-auto px-6 lg:px-8">
        <h2 className="text-[1.75rem] font-bold text-foreground mb-10 text-center">What the community says</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Jamie L.", text: "I've rented cameras, bikes, and camping gear. Every single transaction has been smooth. The trust system really works.", rating: 5, location: "Brooklyn, NY" },
            { name: "Prffiya S.", text: "As an owner I've made over $3,000 renting my camera kit. RentConnect handles all the scary parts — payments, identity, disputes.", rating: 5, location: "Denver, CO" },
            { name: "Marcus R.", text: "The escrow system gave me the confidence to rent out expensive gear. I've never had an issue.", rating: 5, location: "Austin, TX" },
          ].map((t) => (
            <div key={t.name} className="rounded-xl border border-border bg-card p-6">
              <div className="flex mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
