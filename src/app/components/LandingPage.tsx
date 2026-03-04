import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Search, MapPin, Shield, TrendingUp, Star, Users, ArrowRight,
  Camera, Bike, Package, Wrench, Waves, Zap, ChevronRight,
  CheckCircle2, Award, Clock, DollarSign
} from "lucide-react";
import { motion } from "motion/react";

const FEATURED_ITEMS = [
  {
    id: 1,
    title: "Sony FX3 Cinema Camera Kit",
    category: "Photography",
    price: 85,
    rating: 4.97,
    reviews: 132,
    location: "Brooklyn, NY",
    trustScore: 96,
    badge: "Top Owner",
    image: "https://images.unsplash.com/photo-1704467324293-0164f7a87187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnQlMjByZW50YWx8ZW58MXx8fHwxNzcyNTYzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    demand: "high",
    owner: "Marcus R.",
  },
  {
    id: 2,
    title: "Trek Marlin 7 Mountain Bike",
    category: "Sports",
    price: 32,
    rating: 4.91,
    reviews: 87,
    location: "Denver, CO",
    trustScore: 91,
    badge: "Verified",
    image: "https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    demand: "medium",
    owner: "Priya S.",
  },
  {
    id: 3,
    title: "4-Person Camping Bundle",
    category: "Outdoors",
    price: 48,
    rating: 4.88,
    reviews: 64,
    location: "Portland, OR",
    trustScore: 88,
    badge: "Eco Pick",
    image: "https://images.unsplash.com/photo-1627820988643-8077d82eed7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG91dGRvb3IlMjBnZWFyfGVufDF8fHx8MTc3MjUzMzcyOXww&ixlib=rb-4.1.0&q=80&w=1080",
    demand: "high",
    owner: "Chen W.",
  },
  {
    id: 4,
    title: "DJI Mavic 3 Pro Drone",
    category: "Tech",
    price: 120,
    rating: 4.99,
    reviews: 41,
    location: "Austin, TX",
    trustScore: 99,
    badge: "Top Owner",
    image: "https://images.unsplash.com/photo-1770411034013-e6cb865ed21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjBhZXJpYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI1NjMxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    demand: "very-high",
    owner: "Jordan T.",
  },
  {
    id: 5,
    title: "Longboard Surfboard 9'2\"",
    category: "Water Sports",
    price: 38,
    rating: 4.85,
    reviews: 93,
    location: "Santa Cruz, CA",
    trustScore: 87,
    badge: "Verified",
    image: "https://images.unsplash.com/photo-1563179705-035836e831bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJmYm9hcmQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc3MjU2MzE2OHww&ixlib=rb-4.1.0&q=80&w=1080",
    demand: "medium",
    owner: "Sofia M.",
  },
  {
    id: 6,
    title: "DeWalt Power Tool Set (12pc)",
    category: "Tools",
    price: 55,
    rating: 4.93,
    reviews: 178,
    location: "Chicago, IL",
    trustScore: 94,
    badge: "Top Renter",
    image: "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZHJpbGwlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzI1NjMxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    demand: "low",
    owner: "Derek O.",
  },
];

const CATEGORIES = [
  { icon: Camera, label: "Photography", count: "2.4k", color: "#FF5757" },
  { icon: Bike, label: "Sports", count: "4.1k", color: "#00C9A7" },
  { icon: Package, label: "Outdoors", count: "3.2k", color: "#F59E0B" },
  { icon: Zap, label: "Tech & Gadgets", count: "1.8k", color: "#7C3AED" },
  { icon: Wrench, label: "Tools", count: "5.6k", color: "#3B82F6" },
  { icon: Waves, label: "Water Sports", count: "980", color: "#06B6D4" },
];

const TRUST_STATS = [
  { value: "98.7%", label: "Dispute-free rentals" },
  { value: "4.94", label: "Avg owner rating" },
  { value: "< 3 hrs", label: "Avg response time" },
  { value: "$0", label: "Hidden fees" },
];

function DemandBadge({ level }: { level: string }) {
  const config = {
    "very-high": { label: " Surge Pricing", bg: "rgba(255,87,87,0.15)", color: "#FF5757" },
    "high": { label: " High Demand", bg: "rgba(245,158,11,0.15)", color: "#F59E0B" },
    "medium": { label: " Trending", bg: "rgba(0,201,167,0.15)", color: "#00C9A7" },
    "low": { label: " Available Now", bg: "rgba(99,102,241,0.15)", color: "#818CF8" },
  };
  const c = config[level as keyof typeof config] || config.low;
  return (
    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.color, fontFamily: "'Space Mono', monospace" }}>
      {c.label}
    </span>
  );
}

function TrustRing({ score, size = 48 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#00C9A7" : score >= 75 ? "#F59E0B" : "#FF5757";

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={4} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth={4} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
        />
      </svg>
      <span className="text-xs relative z-10" style={{ color, fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: size < 50 ? 11 : 13 }}>
        {score}
      </span>
    </div>
  );
}

function ItemCard({ item, index }: { item: typeof FEATURED_ITEMS[0]; index: number }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      onClick={() => navigate(`/item/${item.id}`)}
      className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Badge */}
        <div className="absolute top-3 left-3">
          <span className="text-xs px-2.5 py-1 rounded-full bg-primary text-primary-foreground font-semibold"
            style={{
              fontSize: 11,
            }}>
            {item.badge === "Top Owner" && "⭐ "}{item.badge}
          </span>
        </div>

        {/* Trust Ring */}
        <div className="absolute top-3 right-3 rounded-full p-0.5 bg-background/80 backdrop-blur-sm">
          <TrustRing score={item.trustScore} size={44} />
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-3 left-3">
          <DemandBadge level={item.demand} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm leading-snug text-foreground font-semibold group-hover:text-primary transition-colors">
            {item.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 mb-3">
          <MapPin size={12} className="text-muted-foreground/70 shrink-0" />
          <span className="text-xs text-muted-foreground">{item.location}</span>
          <span className="text-muted-foreground/50">·</span>
          <span className="text-xs px-1.5 py-0.5 rounded-md text-muted-foreground bg-secondary">{item.category}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-foreground font-bold text-base" style={{ fontFamily: "'Space Mono', monospace" }}>${item.price}</span>
            <span className="text-muted-foreground text-xs"> / day</span>
          </div>
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs text-foreground font-semibold">{item.rating}</span>
            <span className="text-xs text-muted-foreground">({item.reviews})</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function LandingPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");

  const handleSearch = () => {
    navigate(`/explore?q=${searchQuery}&loc=${searchLocation}`);
  };

  return (
    <div className="pt-16 bg-background text-foreground">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background grid + gradients */}
        <div className="absolute inset-0 overflow-hidden bg-white">
           <div className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }} />
          <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-primary/5 " />
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/5" />
        </div>

        <div className="relative max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-secondary/50 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-foreground/80">The new peer-to-peer rental experience</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-foreground mb-6"
              style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em" }}
            >
              Borrow, don't buy.{" "}
              <br />
              <span className="text-primary">
                Unlock your city.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-muted-foreground mb-10 max-w-xl"
              style={{ fontSize: "1.125rem", lineHeight: 1.7 }}
            >
              Access thousands of items from people nearby. From cameras for your next shoot to bikes for your next adventure.
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-2 p-2 rounded-2xl border border-border bg-card shadow-lg mb-6 max-w-2xl"
            >
              <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl bg-secondary/50">
                <Search size={18} className="text-muted-foreground shrink-0" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="What are you looking for?"
                  className="bg-transparent border-none outline-none text-foreground placeholder-muted-foreground flex-1 text-sm"
                />
              </div>
              <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl bg-secondary/50">
                <MapPin size={18} className="text-muted-foreground shrink-0" />
                <input
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  placeholder="City or zip code"
                  className="bg-transparent border-none outline-none text-foreground placeholder-muted-foreground flex-1 text-sm"
                />
              </div>
              <button
                onClick={handleSearch}
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold transition-all duration-200 hover:bg-primary/90 active:scale-95"
              >
                Search
              </button>
            </motion.div>

            {/* Quick picks */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex items-center gap-2 flex-wrap"
            >
              <span className="text-xs text-muted-foreground">Popular:</span>
              {["Sony Camera", "Mountain Bike", "Drone", "Surfboard", "Power Tools"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => { setSearchQuery(tag); navigate(`/explore?q=${tag}`); }}
                  className="text-xs px-3 py-1.5 rounded-full border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
                >
                  {tag}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Floating Stats */}
          <div className="absolute -right-56 top-1/2 -translate-y-1/2 hidden xl:block space-y-4 pr-8">
            {[
              { label: "Active Rentals", value: "12,847", icon: Package, color: "var(--primary)" },
              { label: "Avg Trust Score", value: "91.4", icon: Shield, color: "#6f42c1" },
              { label: "Avg Owner Earnings", value: "$340/mo", icon: DollarSign, color: "#fd7e14" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/80 backdrop-blur-sm shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${stat.color}20` }}>
                  <stat.icon size={16} style={{ color: stat.color }} />
                </div>
                <div>
                  <div className="text-sm font-bold" style={{ fontFamily: "'Space Mono', monospace", color: stat.color }}>{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Stats Band */}
      <section className="border-y border-border bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl mb-1 font-bold text-primary" style={{ fontFamily: "'Space Mono', monospace" }}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#00C9A7", fontFamily: "'Space Mono', monospace" }}>Browse by type</p>
            <h2 className="text-3xl md:text-4xl" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>Every category,<br />one platform.</h2>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="hidden md:flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
          >
            All categories <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {CATEGORIES.map((cat, i) => (
            <motion.button
              key={cat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => navigate(`/explore?cat=${cat.label}`)}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl border border-white/[0.08] hover:border-white/20 transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}>
                <cat.icon size={22} style={{ color: cat.color }} />
              </div>
              <div className="text-center">
                <div className="text-sm text-white/80" style={{ fontWeight: 600 }}>{cat.label}</div>
                <div className="text-xs mt-0.5" style={{ color: cat.color, fontFamily: "'Space Mono', monospace" }}>{cat.count} items</div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] mb-2" style={{ color: "#7C3AED", fontFamily: "'Space Mono', monospace" }}>Handpicked for you</p>
            <h2 className="text-3xl md:text-4xl" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>Featured<br />right now.</h2>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 text-sm text-white/60 hover:text-white hover:border-white/20 transition-all"
          >
            View all <ArrowRight size={15} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_ITEMS.map((item, i) => (
            <ItemCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* Trust & Safety Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />
          <div className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 70%)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#FF5757", fontFamily: "'Space Mono', monospace" }}>What makes us different</p>
              <h2 className="text-3xl md:text-4xl mb-6" style={{ fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                Trust isn't optional.<br />
                <span style={{ color: "#7C3AED" }}>It's our engine.</span>
              </h2>
              <p className="text-white/50 mb-8" style={{ lineHeight: 1.8 }}>
                Every user has a Trust Score built from identity verification, rental history, community endorsements, and response behavior — displayed openly for all.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Shield, title: "Identity Verified Users", desc: "Email, phone, government ID, payment — all verified layers", color: "#00C9A7" },
                  { icon: TrendingUp, title: "Dynamic Pricing Engine", desc: "Prices adapt to real-time demand — owners earn more during peak times", color: "#F59E0B" },
                  { icon: Award, title: "Community Badges", desc: "Top Owner, Verified Renter, Eco Pick — earned not bought", color: "#7C3AED" },
                  { icon: Clock, title: "Escrow Payments", desc: "Money held safely until rental completion — zero fraud risk", color: "#FF5757" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                      <item.icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-sm mb-0.5" style={{ fontWeight: 600 }}>{item.title}</div>
                      <div className="text-sm text-white/40">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Trust Score Card */}
            <div className="relative">
              <div className="rounded-3xl p-8 border border-white/10"
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(20px)" }}>
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <div className="text-sm text-white/50 mb-1">Trust Score</div>
                    <div className="text-5xl" style={{ fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>92</div>
                    <div className="text-xs text-white/30 mt-1">Top 8% of all users</div>
                  </div>
                  <TrustRing score={92} size={80} />
                </div>

                {/* Verification Layers */}
                <div className="space-y-3 mb-6">
                  {[
                    { label: "Email verified", done: true },
                    { label: "Phone verified", done: true },
                    { label: "Government ID", done: true },
                    { label: "Payment verified", done: true },
                    { label: "Social profiles (2/3)", done: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-sm text-white/60">{item.label}</span>
                      <CheckCircle2 size={16} style={{ color: item.done ? "#00C9A7" : "rgba(255,255,255,0.2)" }}
                        className={item.done ? "fill-[#00C9A7]/10" : ""} />
                    </div>
                  ))}
                </div>

                {/* Ratings */}
                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/10">
                  <div className="rounded-xl p-3" style={{ background: "rgba(0,201,167,0.08)", border: "1px solid rgba(0,201,167,0.15)" }}>
                    <div className="text-xs text-white/40 mb-1">As Owner</div>
                    <div className="flex items-baseline gap-1">
                      <span style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>4.9</span>
                      <Star size={12} className="fill-[#00C9A7] text-[#00C9A7]" />
                    </div>
                    <div className="text-xs text-white/30">57 reviews</div>
                  </div>
                  <div className="rounded-xl p-3" style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.15)" }}>
                    <div className="text-xs text-white/40 mb-1">As Renter</div>
                    <div className="flex items-baseline gap-1">
                      <span style={{ fontSize: 20, fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#7C3AED" }}>4.7</span>
                      <Star size={12} className="fill-[#7C3AED] text-[#7C3AED]" />
                    </div>
                    <div className="text-xs text-white/30">34 reviews</div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 px-3 py-2 rounded-xl border border-white/10 text-xs"
                style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B", backdropFilter: "blur(8px)" }}>
                ⭐ Top Owner Badge
              </div>
              <div className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl border border-white/10 text-xs"
                style={{ background: "rgba(0,201,167,0.12)", color: "#00C9A7", backdropFilter: "blur(8px)" }}>
                ✓ 98.7% Dispute-Free
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: "#00C9A7", fontFamily: "'Space Mono', monospace" }}>The process</p>
          <h2 className="text-3xl md:text-4xl" style={{ fontWeight: 800, letterSpacing: "-0.02em" }}>3 steps. Zero friction.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector */}
          <div className="hidden md:block absolute top-10 left-[20%] right-[20%] h-px"
            style={{ background: "" }} />

          {[
            {
              step: "01", title: "Find & Filter",
              desc: "Search by category, location, price, dates, and trust score. See real-time availability.",
              color: "#00C9A7",
            },
            {
              step: "02", title: "Book & Chat",
              desc: "Request a rental, chat with the owner in real-time, and confirm with secure escrow payment.",
              color: "#7C3AED",
            },
            {
              step: "03", title: "Rent & Review",
              desc: "Enjoy your rental. Rate each other. Build your Trust Score. Earn community badges.",
              color: "#FF5757",
            },
          ].map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative rounded-2xl p-6 border border-white/[0.08]"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 relative z-10"
                style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}>
                <span style={{ color: step.color, fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 12 }}>{step.step}</span>
              </div>
              <h3 className="mb-2" style={{ fontWeight: 700, fontSize: 18 }}>{step.title}</h3>
              <p className="text-white/40 text-sm" style={{ lineHeight: 1.7 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(0,201,167,0.08) 0%, rgba(124,58,237,0.08) 100%)" }} />
        <div className="absolute inset-0 border-y border-white/[0.06]" />

        <div className="relative max-w-3xl mx-auto text-center px-4">
          <h2 className="mb-4" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
            Start earning from<br />
            <span style={{ background: "linear-gradient(135deg, #00C9A7, #7C3AED)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              what you already own.
            </span>
          </h2>
          <p className="text-white/40 mb-8 text-base" style={{ lineHeight: 1.7 }}>
            List your first item in under 3 minutes. Set your own prices.<br />We handle payments, insurance guidance, and dispute resolution.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => navigate("/list-item")}
              className="px-8 py-4 rounded-xl text-white transition-all duration-200 active:scale-95"
              style={{ background: "linear-gradient(135deg, #00C9A7, #7C3AED)", fontWeight: 700 }}
            >
              List Your First Item →
            </button>
            <button
              onClick={() => navigate("/explore")}
              className="px-8 py-4 rounded-xl border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all duration-200"
              style={{ fontWeight: 600 }}
            >
              Browse Rentals
            </button>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            {["Free to list", "No subscription", "Secure payments", "24/7 support"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-white/40">
                <CheckCircle2 size={14} style={{ color: "#00C9A7" }} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #00C9A7, #7C3AED)" }}>
                  <Zap size={14} className="text-white fill-white" />
                </div>
                <span style={{ fontWeight: 700 }}>Rent<span style={{ color: "#00C9A7" }}>Connect</span></span>
              </div>
              <p className="text-sm text-white/30" style={{ lineHeight: 1.7 }}>
                Trust-first peer-to-peer rental marketplace. Built for real people sharing real things.
              </p>
            </div>
            {[
              { title: "Platform", links: ["Explore", "List an Item", "How it Works", "Pricing"] },
              { title: "Trust & Safety", links: ["Trust Score", "Verification", "Disputes", "Insurance"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            ].map((col) => (
              <div key={col.title}>
                <div className="text-xs uppercase tracking-[0.15em] text-white/30 mb-4" style={{ fontFamily: "'Space Mono', monospace" }}>{col.title}</div>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button className="text-sm text-white/40 hover:text-white transition-colors">{link}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20">© 2026 RentConnect. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <Users size={12} className="text-white/20" />
              <span className="text-xs text-white/20">12,847 active rentals right now</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
