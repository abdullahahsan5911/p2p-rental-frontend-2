import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  Star, MapPin, Shield, CheckCircle2, MessageSquare,
  ChevronLeft, ChevronRight, TrendingUp, Award, AlertTriangle,
  Package, Clock, Heart, Share2
} from "lucide-react";
import { motion } from "motion/react";

const ITEMS: Record<string, any> = {
  "1": {
    id: 1, title: "Sony FX3 Cinema Camera Kit", category: "Photography", price: 85,
    rating: 4.97, reviews: 132, location: "Brooklyn, NY", trustScore: 96,
    badge: "Top Owner", demand: "high",
    images: [
      "https://images.unsplash.com/photo-1704467324293-0164f7a87187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnQlMjByZW50YWx8ZW58MXx8fHwxNzcyNTYzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1770411034013-e6cb865ed21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjBhZXJpYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI1NjMxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    condition: "Excellent", deposit: 500,
    description: "Professional Sony FX3 Full-Frame Cinema Camera packed with everything you need for a film shoot. Includes 2x batteries, charger, cage, top handle, XLR unit, 64GB CFexpress card, and pelican hard case. Perfect for documentaries, music videos, and short films.",
    included: ["Sony FX3 Body", "XLR-K3M Adapter", "2× Sony NP-FZ100 Batteries", "Multi-battery Charger", "SmallRig Cage Kit", "64GB CFexpress Card", "Pelican 1510 Case"],
    rules: ["No commercial projects without prior notice", "Return clean & in same condition", "Report any damage immediately"],
    owner: { name: "Marcus R.", avatar: "MR", trustScore: 96, ownerRating: 4.9, ownerReviews: 57, verified: true, responseTime: "< 1 hr", member: "3 years" },
    reviewsList: [
      { name: "Jamie L.", rating: 5, text: "Absolutely pristine gear. Marcus was super helpful and responsive. Will rent again for sure.", time: "2 weeks ago" },
      { name: "Ola M.", rating: 5, text: "Perfect for our short film production. Everything was included and worked flawlessly.", time: "1 month ago" },
      { name: "Sam K.", rating: 4, text: "Great kit, minor scratch on the cage but camera itself was perfect. Quick handover.", time: "2 months ago" },
    ],
  },
  "2": {
    id: 2, title: "Trek Marlin 7 Mountain Bike", category: "Sports", price: 32,
    rating: 4.91, reviews: 87, location: "Denver, CO", trustScore: 91,
    badge: "Verified", demand: "medium",
    images: ["https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=1080"],
    condition: "Good", deposit: 200,
    description: "Trek Marlin 7 in excellent condition. 29-inch wheels, 21-speed Shimano drivetrain, hydraulic disc brakes. Perfect for trail riding around Denver's amazing mountain trails. Helmet included.",
    included: ["Trek Marlin 7 Bike", "Lock", "Helmet (M/L)", "Pump & Patch Kit"],
    rules: ["Wear helmet at all times", "No road riding after dark", "Return with clean chain"],
    owner: { name: "Priya S.", avatar: "PS", trustScore: 91, ownerRating: 4.8, ownerReviews: 34, verified: true, responseTime: "< 2 hrs", member: "1.5 years" },
    reviewsList: [
      { name: "Tom B.", rating: 5, text: "Amazing bike for the trails. Priya was great and gave excellent trail recommendations.", time: "3 days ago" },
      { name: "Nina C.", rating: 5, text: "Exactly as described, very smooth ride. Will definitely rent again.", time: "3 weeks ago" },
    ],
  },
};

function TrustRing({ score, size = 60 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#00C9A7" : score >= 75 ? "#F59E0B" : "#FF5757";
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={5} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={5}
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <span className="relative z-10" style={{ color, fontFamily: "'Space Mono', monospace", fontWeight: 800, fontSize: size < 55 ? 12 : 15 }}>{score}</span>
    </div>
  );
}

const CALENDAR_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const UNAVAILABLE = [3, 4, 10, 11, 17, 22, 23];

export function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = ITEMS[id || "1"] || ITEMS["1"];

  const [currentImg, setCurrentImg] = useState(0);
  const [startDate, setStartDate] = useState<number | null>(null);
  const [endDate, setEndDate] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [bookingStep, setBookingStep] = useState<"select" | "confirm" | "booked">("select");

  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const selectedDays = startDate && endDate
    ? days.filter(d => d >= Math.min(startDate, endDate) && d <= Math.max(startDate, endDate))
    : startDate ? [startDate] : [];

  const numDays = selectedDays.length;
  const subtotal = numDays * item.price;
  const serviceFee = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee;

  const handleDayClick = (day: number) => {
    if (UNAVAILABLE.includes(day)) return;
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (day < startDate) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const demandMultiplier = item.demand === "very-high" ? 1.35 : item.demand === "high" ? 1.15 : 1;
  const dynamicPrice = Math.round(item.price * demandMultiplier);

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Back */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
          <ChevronLeft size={16} /> Back to results
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* LEFT */}
          <div>
            {/* Image Gallery */}
            <div className="relative rounded-2xl overflow-hidden mb-6" style={{ height: 440 }}>
              <img src={item.images[currentImg]} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(11,14,26,0.6) 0%, transparent 50%)" }} />

              {item.images.length > 1 && (
                <>
                  <button onClick={() => setCurrentImg(p => Math.max(0, p - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(11,14,26,0.7)", backdropFilter: "blur(8px)" }}>
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={() => setCurrentImg(p => Math.min(item.images.length - 1, p + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(11,14,26,0.7)", backdropFilter: "blur(8px)" }}>
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Demand badge */}
              <div className="absolute top-4 left-4">
                {item.demand === "very-high" && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
                    style={{ background: "rgba(255,87,87,0.9)", fontWeight: 600 }}>
                    🔥 Surge Pricing Active — {Math.round((demandMultiplier - 1) * 100)}% above base
                  </div>
                )}
                {item.demand === "high" && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
                    style={{ background: "rgba(245,158,11,0.9)", fontWeight: 600 }}>
                    📈 High Demand — Book soon
                  </div>
                )}
              </div>

              {/* Action buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={() => setLiked(!liked)}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                  style={{ background: "rgba(11,14,26,0.7)", backdropFilter: "blur(8px)" }}>
                  <Heart size={16} className={liked ? "fill-[#FF5757] text-[#FF5757]" : "text-white/60"} />
                </button>
                <button className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(11,14,26,0.7)", backdropFilter: "blur(8px)" }}>
                  <Share2 size={16} className="text-white/60" />
                </button>
              </div>

              {/* Image count */}
              <div className="absolute bottom-4 right-4 px-2 py-1 rounded-lg text-xs text-white/60"
                style={{ background: "rgba(11,14,26,0.7)" }}>
                {currentImg + 1} / {item.images.length}
              </div>
            </div>

            {/* Title Row */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2.5 py-1 rounded-full text-white/50"
                    style={{ background: "rgba(255,255,255,0.06)" }}>{item.category}</span>
                  <span className="text-xs px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(0,201,167,0.1)", color: "#00C9A7" }}>
                    {item.condition}
                  </span>
                </div>
                <h1 className="mb-2" style={{ fontSize: "clamp(1.4rem,3vw,2rem)", fontWeight: 800, letterSpacing: "-0.02em" }}>
                  {item.title}
                </h1>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
                    <span style={{ fontWeight: 700 }}>{item.rating}</span>
                    <span className="text-white/40 text-sm">({item.reviews} reviews)</span>
                  </div>
                  <span className="text-white/20">·</span>
                  <div className="flex items-center gap-1">
                    <MapPin size={13} className="text-white/40" />
                    <span className="text-sm text-white/50">{item.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="mb-3" style={{ fontWeight: 700 }}>About this item</h3>
              <p className="text-white/50 text-sm" style={{ lineHeight: 1.8 }}>{item.description}</p>
            </div>

            {/* What's included */}
            <div className="mb-6 rounded-2xl p-5 border border-white/[0.08]"
              style={{ background: "rgba(255,255,255,0.02)" }}>
              <h3 className="mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                <Package size={18} style={{ color: "#00C9A7" }} /> What's Included
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.included.map((inc: string) => (
                  <div key={inc} className="flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color: "#00C9A7" }} />
                    <span className="text-sm text-white/60">{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules */}
            <div className="mb-6 rounded-2xl p-5 border border-white/[0.08]"
              style={{ background: "rgba(255,87,87,0.03)" }}>
              <h3 className="mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                <AlertTriangle size={18} style={{ color: "#FF5757" }} /> Rental Rules
              </h3>
              <ul className="space-y-2">
                {item.rules.map((rule: string) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span style={{ color: "#FF5757", fontSize: 12 }}>→</span>
                    <span className="text-sm text-white/50">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Owner Profile */}
            <div className="rounded-2xl p-6 border border-white/[0.08] mb-8"
              style={{ background: "rgba(255,255,255,0.02)" }}>
              <h3 className="mb-4" style={{ fontWeight: 700 }}>Meet the Owner</h3>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 800, fontSize: 16 }}>
                  {item.owner.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{item.owner.name}</span>
                    {item.owner.verified && (
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(0,201,167,0.12)", color: "#00C9A7" }}>
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-white/40">Member for {item.owner.member}</div>
                </div>
                <TrustRing score={item.owner.trustScore} size={56} />
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: "Owner Rating", value: `${item.owner.ownerRating}★`, color: "#F59E0B" },
                  { label: "Response Time", value: item.owner.responseTime, color: "#00C9A7" },
                  { label: "Reviews", value: item.owner.ownerReviews, color: "#7C3AED" },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl p-3 text-center"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="text-sm mb-0.5" style={{ fontWeight: 700, color: stat.color, fontFamily: "'Space Mono', monospace" }}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/30">{stat.label}</div>
                  </div>
                ))}
              </div>

              <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-sm text-white/60 hover:text-white hover:border-white/25 transition-all w-full justify-center">
                <MessageSquare size={16} />
                Message {item.owner.name.split(" ")[0]}
              </button>
            </div>

            {/* Reviews */}
            <div>
              <h3 className="mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                Reviews
                <span className="text-sm text-white/40 ml-1">({item.reviews})</span>
              </h3>
              <div className="space-y-4">
                {item.reviewsList.map((rev: any, i: number) => (
                  <div key={i} className="rounded-2xl p-5 border border-white/[0.08]"
                    style={{ background: "rgba(255,255,255,0.02)" }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs"
                          style={{ background: "linear-gradient(135deg,#7C3AED,#FF5757)", fontWeight: 700 }}>
                          {rev.name.split(" ").map((n: string) => n[0]).join("")}
                        </div>
                        <div>
                          <div className="text-sm" style={{ fontWeight: 600 }}>{rev.name}</div>
                          <div className="text-xs text-white/30">{rev.time}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, j) => (
                          <Star key={j} size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-white/50" style={{ lineHeight: 1.7 }}>{rev.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Booking Panel */}
          <div className="lg:sticky lg:top-20 self-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-white/10 overflow-hidden"
              style={{ background: "rgba(22,25,38,0.9)", backdropFilter: "blur(20px)" }}
            >
              {/* Price Header */}
              <div className="p-5 border-b border-white/[0.08]">
                <div className="flex items-baseline gap-2 mb-1">
                  <span style={{ fontSize: 28, fontWeight: 800, fontFamily: "'Space Mono', monospace" }}>${dynamicPrice}</span>
                  <span className="text-white/40 text-sm">/day</span>
                  {demandMultiplier > 1 && (
                    <span className="text-xs px-2 py-0.5 rounded-full line-through text-white/30">${item.price}</span>
                  )}
                </div>
                {demandMultiplier > 1 && (
                  <div className="flex items-center gap-1.5 text-xs" style={{ color: "#F59E0B" }}>
                    <TrendingUp size={12} />
                    Dynamic pricing active — demand is {item.demand}
                  </div>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <Star size={13} className="fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="text-sm" style={{ fontWeight: 600 }}>{item.rating}</span>
                  <span className="text-white/30 text-sm">· {item.reviews} reviews</span>
                </div>
              </div>

              {bookingStep === "booked" ? (
                <div className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ background: "rgba(0,201,167,0.15)", border: "1px solid rgba(0,201,167,0.3)" }}>
                    <CheckCircle2 size={32} style={{ color: "#00C9A7" }} />
                  </div>
                  <h3 className="mb-2" style={{ fontWeight: 700, fontSize: 18 }}>Booking Requested!</h3>
                  <p className="text-sm text-white/50 mb-4" style={{ lineHeight: 1.7 }}>
                    {item.owner.name} usually responds within {item.owner.responseTime}.
                    Payment is held in escrow until confirmed.
                  </p>
                  <div className="text-2xl mb-4" style={{ fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>
                    ${total} total
                  </div>
                  <button onClick={() => navigate("/dashboard")}
                    className="w-full py-3 rounded-xl text-white transition-all"
                    style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 700 }}>
                    View in Dashboard →
                  </button>
                </div>
              ) : bookingStep === "confirm" ? (
                <div className="p-5">
                  <h3 className="mb-4" style={{ fontWeight: 700 }}>Confirm Booking</h3>
                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">${dynamicPrice} × {numDays} days</span>
                      <span style={{ fontFamily: "'Space Mono', monospace" }}>${subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Service fee (10%)</span>
                      <span style={{ fontFamily: "'Space Mono', monospace" }}>${serviceFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Security deposit (refundable)</span>
                      <span style={{ fontFamily: "'Space Mono', monospace" }}>${item.deposit}</span>
                    </div>
                    <div className="border-t border-white/10 pt-3 flex justify-between">
                      <span style={{ fontWeight: 700 }}>Total</span>
                      <span style={{ fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>${total + item.deposit}</span>
                    </div>
                  </div>
                  <div className="rounded-xl p-3 mb-4 flex items-center gap-2"
                    style={{ background: "rgba(0,201,167,0.06)", border: "1px solid rgba(0,201,167,0.15)" }}>
                    <Shield size={14} style={{ color: "#00C9A7" }} />
                    <span className="text-xs text-white/50">Payment held in escrow until owner confirms & item returned</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setBookingStep("select")}
                      className="flex-1 py-3 rounded-xl border border-white/10 text-sm text-white/60 hover:text-white transition-all">
                      Back
                    </button>
                    <button onClick={() => setBookingStep("booked")}
                      className="flex-1 py-3 rounded-xl text-white transition-all active:scale-95"
                      style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 700 }}>
                      Confirm & Pay
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-5">
                  {/* Calendar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm" style={{ fontWeight: 600 }}>Select Dates — March 2026</span>
                      <Clock size={14} className="text-white/30" />
                    </div>
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {CALENDAR_DAYS.map(d => (
                        <div key={d} className="text-center text-xs text-white/25 py-1" style={{ fontFamily: "'Space Mono', monospace" }}>{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {/* Offset for month start (Tuesday) */}
                      <div />
                      {days.map((day) => {
                        const unavailable = UNAVAILABLE.includes(day);
                        const isSelected = selectedDays.includes(day);
                        const isStart = day === startDate;
                        const isEnd = day === endDate;
                        return (
                          <button
                            key={day}
                            disabled={unavailable}
                            onClick={() => handleDayClick(day)}
                            className={`
                              relative h-8 w-full rounded-lg text-xs flex items-center justify-center transition-all
                              ${unavailable ? "opacity-25 cursor-not-allowed line-through" : "cursor-pointer hover:bg-white/10"}
                              ${isStart || isEnd ? "text-white" : isSelected ? "text-white/80" : "text-white/60"}
                            `}
                            style={{
                              background: isStart || isEnd
                                ? "linear-gradient(135deg,#00C9A7,#7C3AED)"
                                : isSelected ? "rgba(0,201,167,0.15)" : "",
                              fontFamily: "'Space Mono', monospace",
                              fontWeight: isStart || isEnd ? 700 : 400,
                            }}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>

                    {/* Legend */}
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded opacity-25" style={{ background: "#888" }} />
                        <span className="text-xs text-white/30">Unavailable</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded" style={{ background: "rgba(0,201,167,0.2)" }} />
                        <span className="text-xs text-white/30">Selected</span>
                      </div>
                    </div>
                  </div>

                  {/* Price breakdown */}
                  {numDays > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="mb-4 space-y-2 pt-4 border-t border-white/[0.08]">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">${dynamicPrice} × {numDays} days</span>
                        <span style={{ fontFamily: "'Space Mono', monospace" }}>${subtotal}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Service fee</span>
                        <span style={{ fontFamily: "'Space Mono', monospace" }}>${serviceFee}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-white/[0.08]">
                        <span style={{ fontWeight: 700 }}>Total</span>
                        <span style={{ fontWeight: 800, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>${total}</span>
                      </div>
                    </motion.div>
                  )}

                  <button
                    disabled={numDays === 0}
                    onClick={() => numDays > 0 && setBookingStep("confirm")}
                    className="w-full py-3.5 rounded-xl text-white transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 700 }}
                  >
                    {numDays > 0 ? `Reserve · $${total}` : "Select dates to reserve"}
                  </button>

                  <p className="text-xs text-center text-white/25 mt-3">You won't be charged until the owner confirms</p>
                </div>
              )}
            </motion.div>

            {/* Safety Guarantee */}
            <div className="mt-4 rounded-xl p-4 border border-white/[0.08]"
              style={{ background: "rgba(255,255,255,0.02)" }}>
              <div className="flex items-center gap-2 mb-3">
                <Shield size={16} style={{ color: "#00C9A7" }} />
                <span className="text-sm" style={{ fontWeight: 600 }}>RentConnect Guarantee</span>
              </div>
              <ul className="space-y-1.5">
                {["Secure escrow payments", "Damage deposit protection", "24/7 dispute resolution", "Identity-verified owners"].map((g) => (
                  <li key={g} className="flex items-center gap-2 text-xs text-white/40">
                    <CheckCircle2 size={12} style={{ color: "#00C9A7" }} />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
