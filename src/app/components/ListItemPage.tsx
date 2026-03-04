import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Upload, Camera, Bike, Package, Wrench, Waves, Zap,
  CheckCircle2, ChevronRight, DollarSign, TrendingUp, Info, ArrowLeft
} from "lucide-react";
import { motion } from "motion/react";

const CATEGORIES = [
  { id: "photography", icon: Camera, label: "Photography", color: "#FF5757" },
  { id: "sports", icon: Bike, label: "Sports", color: "#00C9A7" },
  { id: "outdoors", icon: Package, label: "Outdoors", color: "#F59E0B" },
  { id: "tech", icon: Zap, label: "Tech & Gadgets", color: "#7C3AED" },
  { id: "tools", icon: Wrench, label: "Tools", color: "#3B82F6" },
  { id: "water", icon: Waves, label: "Water Sports", color: "#06B6D4" },
];

const CONDITIONS = ["Like New", "Excellent", "Good", "Fair"];

const DYNAMIC_SUGGESTIONS = {
  photography: { low: 50, mid: 85, high: 140, demand: "High this weekend (+28%)" },
  sports: { low: 20, mid: 38, high: 65, demand: "Trending in your area" },
  outdoors: { low: 30, mid: 50, high: 90, demand: "Spring surge detected" },
  tech: { low: 40, mid: 75, high: 130, demand: "Very high — surge pricing" },
  tools: { low: 25, mid: 45, high: 80, demand: "Steady demand" },
  water: { low: 25, mid: 42, high: 70, demand: "Seasonal peak incoming" },
};

const STEPS = ["Category", "Details", "Pricing", "Photos", "Review"];

export function ListItemPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState<number | "">("");
  const [deposit, setDeposit] = useState<number | "">("");
  const [autoPricing, setAutoPricing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const suggestions = DYNAMIC_SUGGESTIONS[category as keyof typeof DYNAMIC_SUGGESTIONS];

  const canNext = () => {
    if (step === 0) return !!category;
    if (step === 1) return title.length >= 5 && !!condition;
    if (step === 2) return !!price;
    return true;
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg,rgba(0,201,167,0.2),rgba(124,58,237,0.2))", border: "1px solid rgba(0,201,167,0.3)" }}>
            <CheckCircle2 size={40} style={{ color: "#00C9A7" }} />
          </div>
          <h1 className="mb-3" style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
            🎉 Item Listed!
          </h1>
          <p className="text-white/50 mb-6" style={{ lineHeight: 1.7 }}>
            <strong className="text-white">{title || "Your item"}</strong> is now live on RentConnect.
            We'll notify you as soon as someone requests a booking.
          </p>
          <div className="rounded-2xl p-5 mb-6 border border-white/[0.08] text-left space-y-3"
            style={{ background: "rgba(255,255,255,0.02)" }}>
            {[
              { label: "Status", value: "🟢 Live & Active" },
              { label: "Base Price", value: `$${price}/day` },
              { label: "Auto-pricing", value: autoPricing ? "Enabled 🤖" : "Manual" },
              { label: "Trust boost", value: "+5 Trust Score points for listing" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between text-sm">
                <span className="text-white/40">{item.label}</span>
                <span style={{ fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/dashboard")}
              className="flex-1 py-3 rounded-xl text-white transition-all"
              style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 700 }}>
              View Dashboard
            </button>
            <button onClick={() => navigate("/explore")}
              className="flex-1 py-3 rounded-xl border border-white/10 text-white/60 hover:text-white transition-all">
              Browse Listings
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {/* Back */}
        <button onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}
          className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors mb-8">
          <ArrowLeft size={15} /> {step > 0 ? "Back" : "Return"}
        </button>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition-all ${
                  i < step ? "text-white" : i === step ? "text-white" : "text-white/30"
                }`}
                  style={{
                    background: i < step ? "#00C9A7" : i === step ? "linear-gradient(135deg,#00C9A7,#7C3AED)" : "rgba(255,255,255,0.05)",
                    border: i === step ? "none" : "1px solid rgba(255,255,255,0.1)",
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: 700,
                  }}>
                  {i < step ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <span className={`text-sm hidden sm:inline ${i === step ? "text-white" : "text-white/30"}`}
                  style={{ fontWeight: i === step ? 600 : 400 }}>
                  {s}
                </span>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px mx-2" style={{ background: i < step ? "#00C9A7" : "rgba(255,255,255,0.08)", minWidth: 20 }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* STEP 0 — Category */}
          {step === 0 && (
            <div>
              <h2 className="mb-2" style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                What are you listing?
              </h2>
              <p className="text-white/40 mb-8 text-sm">Select a category to get started</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`group flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all duration-200`}
                    style={{
                      background: category === cat.id ? `${cat.color}12` : "rgba(255,255,255,0.02)",
                      borderColor: category === cat.id ? `${cat.color}50` : "rgba(255,255,255,0.08)",
                    }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 group-hover:scale-105"
                      style={{ background: `${cat.color}15`, border: `1px solid ${cat.color}30` }}>
                      <cat.icon size={22} style={{ color: cat.color }} />
                    </div>
                    <span className="text-sm" style={{ fontWeight: 600, color: category === cat.id ? "white" : "rgba(255,255,255,0.6)" }}>
                      {cat.label}
                    </span>
                    {category === cat.id && (
                      <div className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: cat.color }}>
                        <CheckCircle2 size={12} className="text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 1 — Details */}
          {step === 1 && (
            <div>
              <h2 className="mb-2" style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Tell us about your item
              </h2>
              <p className="text-white/40 mb-8 text-sm">Good descriptions get 3× more bookings</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>Item Title *</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sony FX3 Cinema Camera with Lens Kit"
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-white/25 outline-none focus:border-[#00C9A7]/50 transition-all text-sm"
                  />
                  <p className="text-xs text-white/25 mt-1.5">{title.length}/80 characters</p>
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What's included? What should renters know? Any quirks?"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-white/25 outline-none focus:border-[#00C9A7]/50 transition-all text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-3" style={{ fontWeight: 600 }}>Condition *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CONDITIONS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCondition(c)}
                        className="py-2.5 px-3 rounded-xl border text-sm transition-all"
                        style={{
                          background: condition === c ? "rgba(0,201,167,0.1)" : "rgba(255,255,255,0.02)",
                          borderColor: condition === c ? "rgba(0,201,167,0.4)" : "rgba(255,255,255,0.08)",
                          color: condition === c ? "#00C9A7" : "rgba(255,255,255,0.5)",
                          fontWeight: condition === c ? 600 : 400,
                        }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>Location</label>
                  <input
                    placeholder="City, State"
                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-white/25 outline-none focus:border-[#00C9A7]/50 transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — Pricing */}
          {step === 2 && (
            <div>
              <h2 className="mb-2" style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Set your price
              </h2>
              <p className="text-white/40 mb-8 text-sm">Smart pricing helps you earn 40% more</p>

              {/* Demand insight */}
              {suggestions && (
                <div className="rounded-2xl p-4 mb-6 border"
                  style={{ background: "rgba(245,158,11,0.05)", borderColor: "rgba(245,158,11,0.2)" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={15} style={{ color: "#F59E0B" }} />
                    <span className="text-sm" style={{ fontWeight: 600, color: "#F59E0B" }}>Market Insight</span>
                  </div>
                  <p className="text-sm text-white/50">{suggestions.demand}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xs text-white/30">Market range:</span>
                    <span className="text-xs px-2 py-1 rounded-lg" style={{ background: "rgba(255,255,255,0.05)", fontFamily: "'Space Mono', monospace" }}>
                      ${suggestions.low} – ${suggestions.high}/day
                    </span>
                    <span className="text-xs" style={{ color: "#F59E0B" }}>Sweet spot: ${suggestions.mid}/day</span>
                  </div>
                </div>
              )}

              <div className="space-y-5">
                {/* Base Price */}
                <div>
                  <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>Base Price per Day *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" style={{ fontFamily: "'Space Mono', monospace" }}>$</span>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value ? +e.target.value : "")}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-white/25 outline-none focus:border-[#00C9A7]/50 transition-all"
                      style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700 }}
                    />
                  </div>
                  {/* Quick pick */}
                  {suggestions && (
                    <div className="flex gap-2 mt-2">
                      {[
                        { label: "Budget", val: suggestions.low },
                        { label: "Sweet Spot", val: suggestions.mid },
                        { label: "Premium", val: suggestions.high },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          onClick={() => setPrice(opt.val)}
                          className="flex-1 py-1.5 rounded-lg text-xs border border-white/10 text-white/50 hover:border-white/25 hover:text-white transition-all"
                        >
                          {opt.label}<br />
                          <span style={{ fontFamily: "'Space Mono', monospace", fontWeight: 700 }}>${opt.val}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Security Deposit */}
                <div>
                  <label className="block text-sm mb-2" style={{ fontWeight: 600 }}>
                    Security Deposit <span className="text-white/30 text-xs">(optional, refundable)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" style={{ fontFamily: "'Space Mono', monospace" }}>$</span>
                    <input
                      type="number"
                      value={deposit}
                      onChange={(e) => setDeposit(e.target.value ? +e.target.value : "")}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-white placeholder-white/25 outline-none focus:border-[#00C9A7]/50 transition-all"
                    />
                  </div>
                </div>

                {/* Auto Pricing */}
                <div className="flex items-start gap-4 p-4 rounded-xl border border-white/[0.08] cursor-pointer"
                  style={{ background: autoPricing ? "rgba(0,201,167,0.06)" : "rgba(255,255,255,0.02)" }}
                  onClick={() => setAutoPricing(!autoPricing)}>
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition-all ${autoPricing ? "" : "border-white/20"}`}
                    style={autoPricing ? { background: "#00C9A7", border: "1px solid #00C9A7" } : {}}>
                    {autoPricing && <CheckCircle2 size={13} className="text-white" />}
                  </div>
                  <div>
                    <div className="text-sm flex items-center gap-2" style={{ fontWeight: 600 }}>
                      Enable Smart Auto-Pricing
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(124,58,237,0.15)", color: "#A78BFA" }}>AI</span>
                    </div>
                    <p className="text-xs text-white/40 mt-1" style={{ lineHeight: 1.6 }}>
                      Our engine automatically adjusts your price based on demand, season, and local events. Owners with auto-pricing earn 38% more on average.
                    </p>
                  </div>
                </div>

                {/* Earnings estimate */}
                {price && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="rounded-xl p-4 border"
                    style={{ background: "rgba(0,201,167,0.05)", borderColor: "rgba(0,201,167,0.2)" }}>
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign size={15} style={{ color: "#00C9A7" }} />
                      <span className="text-sm" style={{ fontWeight: 600 }}>Estimated Monthly Earnings</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[
                        { label: "Low (6 days/mo)", value: Math.round(+price * 6 * 0.9) },
                        { label: "Avg (12 days/mo)", value: Math.round(+price * 12 * 0.9) },
                        { label: "High (20 days/mo)", value: Math.round(+price * 20 * 0.9) },
                      ].map((e) => (
                        <div key={e.label}>
                          <div className="text-lg" style={{ fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>
                            ${e.value}
                          </div>
                          <div className="text-xs text-white/30 mt-0.5">{e.label}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-white/30 mt-2 text-center">After 10% platform fee</p>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3 — Photos */}
          {step === 3 && (
            <div>
              <h2 className="mb-2" style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Add photos
              </h2>
              <p className="text-white/40 mb-8 text-sm">Items with 5+ photos get 2.5× more bookings</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {/* Main Upload */}
                <div className="col-span-2 border-2 border-dashed border-white/15 rounded-2xl flex flex-col items-center justify-center py-12 gap-3 cursor-pointer hover:border-white/30 transition-all"
                  style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ background: "rgba(0,201,167,0.1)", border: "1px solid rgba(0,201,167,0.2)" }}>
                    <Upload size={24} style={{ color: "#00C9A7" }} />
                  </div>
                  <div className="text-center">
                    <div className="text-sm" style={{ fontWeight: 600 }}>Drop photos here</div>
                    <div className="text-xs text-white/30 mt-1">or click to browse · JPG, PNG up to 10MB each</div>
                  </div>
                  <button className="px-4 py-2 rounded-xl text-sm"
                    style={{ background: "rgba(0,201,167,0.1)", color: "#00C9A7", border: "1px solid rgba(0,201,167,0.2)" }}>
                    Select Photos
                  </button>
                </div>
              </div>

              {/* Photo Tips */}
              <div className="rounded-xl p-4 border border-white/[0.08]" style={{ background: "rgba(255,255,255,0.02)" }}>
                <div className="flex items-center gap-2 mb-3">
                  <Info size={14} className="text-white/40" />
                  <span className="text-sm text-white/50" style={{ fontWeight: 600 }}>Photo Tips</span>
                </div>
                <ul className="space-y-1.5">
                  {[
                    "Use natural lighting for best results",
                    "Show all included accessories",
                    "Include close-ups of any wear or damage",
                    "Add a photo showing the item in use",
                  ].map((tip) => (
                    <li key={tip} className="text-xs text-white/35 flex items-center gap-2">
                      <span style={{ color: "#00C9A7" }}>→</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* STEP 4 — Review */}
          {step === 4 && (
            <div>
              <h2 className="mb-2" style={{ fontSize: "1.6rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
                Review & Publish
              </h2>
              <p className="text-white/40 mb-8 text-sm">Everything look good?</p>

              <div className="rounded-2xl p-5 border border-white/[0.08] mb-6 space-y-4"
                style={{ background: "rgba(255,255,255,0.02)" }}>
                {[
                  { label: "Category", value: CATEGORIES.find(c => c.id === category)?.label || "—" },
                  { label: "Title", value: title || "—" },
                  { label: "Condition", value: condition || "—" },
                  { label: "Base Price", value: price ? `$${price}/day` : "—" },
                  { label: "Security Deposit", value: deposit ? `$${deposit}` : "None" },
                  { label: "Smart Auto-Pricing", value: autoPricing ? "Enabled 🤖" : "Disabled" },
                ].map((field) => (
                  <div key={field.label} className="flex items-center justify-between">
                    <span className="text-sm text-white/40">{field.label}</span>
                    <span className="text-sm" style={{ fontWeight: 600 }}>{field.value}</span>
                  </div>
                ))}
              </div>

              {/* Trust points */}
              <div className="rounded-xl p-4 mb-6 border"
                style={{ background: "rgba(124,58,237,0.06)", borderColor: "rgba(124,58,237,0.2)" }}>
                <div className="flex items-center gap-2">
                  <TrendingUp size={15} style={{ color: "#7C3AED" }} />
                  <span className="text-sm" style={{ fontWeight: 600, color: "#A78BFA" }}>
                    Publishing this item adds +5 Trust Score points
                  </span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-4 rounded-xl text-white transition-all active:scale-95"
                style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 700, fontSize: 16 }}
              >
                🚀 Publish Listing
              </button>
              <p className="text-xs text-center text-white/25 mt-3">
                By publishing, you agree to RentConnect's Community Guidelines
              </p>
            </div>
          )}
        </motion.div>

        {/* Navigation */}
        {step < 4 && (
          <div className="flex justify-between mt-10">
            <button
              onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}
              className="px-6 py-3 rounded-xl border border-white/10 text-sm text-white/50 hover:text-white hover:border-white/25 transition-all"
            >
              {step === 0 ? "Cancel" : "Back"}
            </button>
            <button
              disabled={!canNext()}
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: canNext() ? "linear-gradient(135deg,#00C9A7,#7C3AED)" : "rgba(255,255,255,0.05)", fontWeight: 600 }}
            >
              {step === 3 ? "Review Listing" : "Continue"} <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
