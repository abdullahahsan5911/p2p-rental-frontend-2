import { useState } from "react";
import { useNavigate } from "react-router";
import { addListing } from "../../data/store";
import {
  Upload, Camera, Bike, Package, Wrench, Waves, Zap,
  CheckCircle2, ChevronRight, DollarSign, TrendingUp, Info, ArrowLeft
} from "lucide-react";
import { motion } from "motion/react";

const CATEGORIES = [
  { id: "photography", icon: Camera, label: "Photography" },
  { id: "sports", icon: Bike, label: "Sports" },
  { id: "outdoors", icon: Package, label: "Outdoors" },
  { id: "tech", icon: Zap, label: "Tech & Gadgets" },
  { id: "tools", icon: Wrench, label: "Tools" },
  { id: "water", icon: Waves, label: "Water Sports" },
];

const CONDITIONS = ["Like New", "Excellent", "Good", "Fair"];

const DYNAMIC_SUGGESTIONS = {
  photography: { low: 50, mid: 85, high: 140, demand: "High this weekend (+28%)" },
  sports: { low: 20, mid: 38, high: 65, demand: "Trending in your area" },
  outdoors: { low: 30, mid: 50, high: 90, demand: "Spring surge detected" },
  tech: { low: 40, mid: 75, high: 130, demand: "Very high demand" },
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
    addListing({
      title,
      category,
      price: Number(price),
      condition,
      deposit: Number(deposit) || 0,
      description,
      autoPricing,
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md w-full"
        >
          <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-primary" />
          </div>
          <h1 className="text-[2rem] font-bold tracking-tight text-foreground mb-3">Item Listed!</h1>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            <strong className="text-foreground">{title || "Your item"}</strong> is now live on RentConnect.
            We'll notify you when someone requests a booking.
          </p>
          <div className="rounded-xl p-5 mb-6 border border-border bg-card text-left space-y-3">
            {[
              { label: "Status", value: "Live & Active" },
              { label: "Base Price", value: `$${price}/day` },
              { label: "Auto-pricing", value: autoPricing ? "Enabled" : "Manual" },
              { label: "Trust boost", value: "+5 Trust Score points for listing" },
            ].map((item) => (
              <div key={item.label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{item.label}</span>
                <span className="font-semibold text-foreground">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/dashboard")}
              className="flex-1 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-[#059669] transition-colors">
              View Dashboard
            </button>
            <button onClick={() => navigate("/explore")}
              className="flex-1 py-3 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">
              Browse Listings
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        {/* Back */}
        <button onClick={() => step > 0 ? setStep(s => s - 1) : navigate(-1)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft size={15} /> {step > 0 ? "Back" : "Return"}
        </button>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center mb-3">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                  i < step
                    ? "bg-primary text-white"
                    : i === step
                    ? "bg-primary text-white"
                    : "bg-secondary text-muted-foreground border border-border"
                }`}>
                  {i < step ? <CheckCircle2 size={14} /> : i + 1}
                </div>
                <span className={`text-sm hidden sm:inline ${i === step ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                  {s}
                </span>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-2 min-w-[20px] ${i < step ? "bg-primary" : "bg-border"}`} />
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
          transition={{ duration: 0.25 }}
        >
          {/* STEP 0 — Category */}
          {step === 0 && (
            <div>
              <h2 className="text-[1.6rem] font-bold tracking-tight text-foreground mb-2">What are you listing?</h2>
              <p className="text-muted-foreground mb-8 text-sm">Select a category to get started</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`group flex flex-col items-center gap-3 p-5 rounded-xl border transition-all duration-200 ${
                      category === cat.id
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-border/80"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      category === cat.id ? "bg-primary/10" : "bg-secondary"
                    }`}>
                      <cat.icon size={22} className={category === cat.id ? "text-primary" : "text-muted-foreground"} />
                    </div>
                    <span className={`text-sm font-medium ${category === cat.id ? "text-primary" : "text-foreground"}`}>
                      {cat.label}
                    </span>
                    {category === cat.id && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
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
              <h2 className="text-[1.6rem] font-bold tracking-tight text-foreground mb-2">Tell us about your item</h2>
              <p className="text-muted-foreground mb-8 text-sm">Good descriptions get 3× more bookings</p>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Item Title *</label>
                  <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Sony FX3 Cinema Camera with Lens Kit"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground outline-none focus:border-primary transition-all text-sm"
                  />
                  <p className="text-xs text-muted-foreground mt-1.5">{title.length}/80 characters</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="What's included? What should renters know? Any quirks?"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground outline-none focus:border-primary transition-all text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">Condition *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CONDITIONS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCondition(c)}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all ${
                          condition === c
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                  <input
                    placeholder="City, State"
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground outline-none focus:border-primary transition-all text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 — Pricing */}
          {step === 2 && (
            <div>
              <h2 className="text-[1.6rem] font-bold tracking-tight text-foreground mb-2">Set your price</h2>
              <p className="text-muted-foreground mb-8 text-sm">Smart pricing helps you earn 40% more</p>

              {suggestions && (
                <div className="rounded-xl p-4 mb-6 border border-amber-200 dark:border-amber-800/40 bg-amber-50 dark:bg-amber-900/10">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={15} className="text-[#F59E0B]" />
                    <span className="text-sm font-semibold text-[#F59E0B]">Market Insight</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{suggestions.demand}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xs text-muted-foreground">Market range:</span>
                    <span className="text-xs px-2 py-1 rounded-lg bg-secondary text-foreground font-medium">
                      ${suggestions.low} – ${suggestions.high}/day
                    </span>
                    <span className="text-xs text-[#F59E0B] font-medium">Sweet spot: ${suggestions.mid}/day</span>
                  </div>
                </div>
              )}

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Base Price per Day *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value ? +e.target.value : "")}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground outline-none focus:border-primary transition-all text-lg font-bold"
                    />
                  </div>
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
                          className="flex-1 py-1.5 rounded-lg text-xs border border-border text-muted-foreground hover:border-primary hover:text-primary transition-all"
                        >
                          {opt.label}<br />
                          <span className="font-semibold">${opt.val}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Security Deposit <span className="text-muted-foreground text-xs font-normal">(optional, refundable)</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                    <input
                      type="number"
                      value={deposit}
                      onChange={(e) => setDeposit(e.target.value ? +e.target.value : "")}
                      placeholder="0"
                      className="w-full pl-8 pr-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground outline-none focus:border-primary transition-all text-sm"
                    />
                  </div>
                </div>

                <div
                  className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                    autoPricing ? "border-primary bg-primary/5" : "border-border bg-card"
                  }`}
                  onClick={() => setAutoPricing(!autoPricing)}
                >
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center border shrink-0 mt-0.5 transition-all ${
                    autoPricing ? "bg-primary border-primary" : "border-border bg-background"
                  }`}>
                    {autoPricing && <CheckCircle2 size={13} className="text-white" />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground flex items-center gap-2">
                      Enable Smart Auto-Pricing
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">AI</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      Our engine automatically adjusts your price based on demand, season, and local events.
                      Owners with auto-pricing earn 38% more on average.
                    </p>
                  </div>
                </div>

                {price && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="rounded-xl p-4 border border-primary/20 bg-primary/5">
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign size={15} className="text-primary" />
                      <span className="text-sm font-semibold text-foreground">Estimated Monthly Earnings</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[
                        { label: "Low (6 days/mo)", value: Math.round(+price * 6 * 0.9) },
                        { label: "Avg (12 days/mo)", value: Math.round(+price * 12 * 0.9) },
                        { label: "High (20 days/mo)", value: Math.round(+price * 20 * 0.9) },
                      ].map((e) => (
                        <div key={e.label}>
                          <div className="text-lg font-bold text-primary">${e.value}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{e.label}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 text-center">After 10% platform fee</p>
                  </motion.div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3 — Photos */}
          {step === 3 && (
            <div>
              <h2 className="text-[1.6rem] font-bold tracking-tight text-foreground mb-2">Add photos</h2>
              <p className="text-muted-foreground mb-8 text-sm">Items with 5+ photos get 2.5× more bookings</p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="col-span-2 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center py-12 gap-3 cursor-pointer hover:border-primary/50 transition-all bg-background">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Upload size={24} className="text-primary" />
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-semibold text-foreground">Drop photos here</div>
                    <div className="text-xs text-muted-foreground mt-1">or click to browse · JPG, PNG up to 10MB each</div>
                  </div>
                  <button className="px-4 py-2 rounded-lg text-sm bg-primary/10 text-primary border border-primary/20 font-medium hover:bg-primary/20 transition-colors">
                    Select Photos
                  </button>
                </div>
              </div>

              <div className="rounded-xl p-4 border border-border bg-card">
                <div className="flex items-center gap-2 mb-3">
                  <Info size={14} className="text-muted-foreground" />
                  <span className="text-sm font-semibold text-foreground">Photo Tips</span>
                </div>
                <ul className="space-y-1.5">
                  {[
                    "Use natural lighting for best results",
                    "Show all included accessories",
                    "Include close-ups of any wear or damage",
                    "Add a photo showing the item in use",
                  ].map((tip) => (
                    <li key={tip} className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">→</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* STEP 4 — Review */}
          {step === 4 && (
            <div>
              <h2 className="text-[1.6rem] font-bold tracking-tight text-foreground mb-2">Review & Publish</h2>
              <p className="text-muted-foreground mb-8 text-sm">Everything look good?</p>

              <div className="rounded-xl p-5 border border-border bg-card mb-6 space-y-4">
                {[
                  { label: "Category", value: CATEGORIES.find(c => c.id === category)?.label || "—" },
                  { label: "Title", value: title || "—" },
                  { label: "Condition", value: condition || "—" },
                  { label: "Base Price", value: price ? `$${price}/day` : "—" },
                  { label: "Security Deposit", value: deposit ? `$${deposit}` : "None" },
                  { label: "Smart Auto-Pricing", value: autoPricing ? "Enabled" : "Disabled" },
                ].map((field) => (
                  <div key={field.label} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{field.label}</span>
                    <span className="text-sm font-semibold text-foreground">{field.value}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl p-4 mb-6 border border-border bg-card">
                <div className="flex items-center gap-2">
                  <TrendingUp size={15} className="text-primary" />
                  <span className="text-sm font-semibold text-primary">
                    Publishing this item adds +5 Trust Score points
                  </span>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-4 rounded-lg bg-primary text-white font-semibold text-base hover:bg-[#059669] transition-colors"
              >
                Publish Listing
              </button>
              <p className="text-xs text-center text-muted-foreground mt-3">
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
              className="px-6 py-3 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
            >
              {step === 0 ? "Cancel" : "Back"}
            </button>
            <button
              disabled={!canNext()}
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-[#059669] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {step === 3 ? "Review Listing" : "Continue"} <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
