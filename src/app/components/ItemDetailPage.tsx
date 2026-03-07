import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useStore } from "../../data/store";
import {
  Star, MapPin, Shield, CheckCircle2, MessageSquare,
  ChevronLeft, ChevronRight, TrendingUp, AlertTriangle,
  Package, Clock, Heart, Share2
} from "lucide-react";
import { motion } from "motion/react";

const CALENDAR_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const UNAVAILABLE = [3, 4, 10, 11, 17, 22, 23];

export function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings } = useStore();
  const item = listings.find((l) => String(l.id) === id) ?? listings[0];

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
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

              {item.images.length > 1 && (
                <>
                  <button onClick={() => setCurrentImg(p => Math.max(0, p - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
                    <ChevronLeft size={18} />
                  </button>
                  <button onClick={() => setCurrentImg(p => Math.min(item.images.length - 1, p + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors">
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Demand badge */}
              {item.demand === "high" && (
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/90 text-white text-xs font-semibold">
                  <TrendingUp size={12} /> High Demand — Book soon
                </div>
              )}

              {/* Action buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={() => setLiked(!liked)}
                  className="w-9 h-9 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors">
                  <Heart size={16} className={liked ? "fill-red-400 text-red-400" : "text-white"} />
                </button>
                <button className="w-9 h-9 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors text-white">
                  <Share2 size={16} />
                </button>
              </div>

              {/* Image count */}
              <div className="absolute bottom-4 right-4 px-2 py-1 rounded-lg bg-black/50 text-white text-xs">
                {currentImg + 1} / {item.images.length}
              </div>
            </div>

            {/* Title Row */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">{item.category}</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">{item.condition}</span>
              </div>
              <h1 className="text-[clamp(1.4rem,3vw,2rem)] font-bold tracking-tight text-foreground mb-2">
                {item.title}
              </h1>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="font-semibold text-foreground">{item.rating}</span>
                  <span className="text-muted-foreground text-sm">({item.reviews} reviews)</span>
                </div>
                <span className="text-border">·</span>
                <div className="flex items-center gap-1">
                  <MapPin size={13} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{item.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-semibold text-foreground mb-3">About this item</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>

            {/* What's included */}
            <div className="mb-6 rounded-xl p-5 border border-border bg-card">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Package size={18} className="text-primary" /> What's Included
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.included.map((inc: string) => (
                  <div key={inc} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-primary shrink-0" />
                    <span className="text-sm text-muted-foreground">{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Rules */}
            <div className="mb-6 rounded-xl p-5 border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <AlertTriangle size={18} className="text-red-500" /> Rental Rules
              </h3>
              <ul className="space-y-2">
                {item.rules.map((rule: string) => (
                  <li key={rule} className="flex items-start gap-2">
                    <span className="text-red-500 text-xs mt-0.5">→</span>
                    <span className="text-sm text-muted-foreground">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Owner Profile */}
            <div className="rounded-xl p-6 border border-border bg-card mb-8">
              <h3 className="font-semibold text-foreground mb-4">Meet the Owner</h3>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shrink-0 text-white font-bold text-base">
                  {item.ownerInfo.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-foreground text-base">{item.ownerInfo.name}</span>
                    {item.ownerInfo.verified && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">Member for {item.ownerInfo.member}</div>
                </div>
                <div className="text-center">
                  <div className="text-[22px] font-bold text-primary">{item.ownerInfo.trustScore}</div>
                  <div className="text-[11px] text-muted-foreground">Trust</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: "Owner Rating", value: `${item.ownerInfo.ownerRating}★` },
                  { label: "Response Time", value: item.ownerInfo.responseTime },
                  { label: "Reviews", value: String(item.ownerInfo.ownerReviews) },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg p-3 text-center border border-border bg-background">
                    <div className="text-sm font-semibold text-foreground mb-0.5">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all w-full justify-center">
                <MessageSquare size={16} />
                Message {item.ownerInfo.name.split(" ")[0]}
              </button>
            </div>

            {/* Reviews */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                Reviews <span className="text-muted-foreground text-sm font-normal ml-1">({item.reviews})</span>
              </h3>
              <div className="space-y-4">
                {item.reviewsList.map((rev: any, i: number) => (
                  <div key={i} className="rounded-xl p-5 border border-border bg-card">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                          {rev.name.split(" ").map((n: string) => n[0]).join("")}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-foreground">{rev.name}</div>
                          <div className="text-xs text-muted-foreground">{rev.time}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, j) => (
                          <Star key={j} size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{rev.text}</p>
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
              className="rounded-xl border border-border bg-card overflow-hidden shadow-sm"
            >
              {/* Price Header */}
              <div className="p-5 border-b border-border">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[28px] font-bold text-foreground">${item.price}</span>
                  <span className="text-muted-foreground text-sm">/day</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Star size={13} className="fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="text-sm font-semibold text-foreground">{item.rating}</span>
                  <span className="text-muted-foreground text-sm">· {item.reviews} reviews</span>
                </div>
              </div>

              {bookingStep === "booked" ? (
                <div className="p-6 text-center">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} className="text-primary" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2">Booking Requested!</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {item.ownerInfo.name} usually responds within {item.ownerInfo.responseTime}.
                    Payment is held in escrow until confirmed.
                  </p>
                  <div className="text-2xl font-bold text-primary mb-4">${total} total</div>
                  <button onClick={() => navigate("/dashboard")}
                    className="w-full py-3 rounded-lg bg-primary text-white font-semibold hover:bg-[#059669] transition-colors">
                    View in Dashboard →
                  </button>
                </div>
              ) : bookingStep === "confirm" ? (
                <div className="p-5">
                  <h3 className="font-semibold text-foreground mb-4">Confirm Booking</h3>
                  <div className="space-y-3 mb-5">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">${item.price} × {numDays} days</span>
                      <span className="text-foreground">${subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Service fee (10%)</span>
                      <span className="text-foreground">${serviceFee}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Security deposit (refundable)</span>
                      <span className="text-foreground">${item.deposit}</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between">
                      <span className="font-semibold text-foreground">Total</span>
                      <span className="font-bold text-primary">${total + item.deposit}</span>
                    </div>
                  </div>
                  <div className="rounded-lg p-3 mb-4 flex items-center gap-2 bg-primary/5 border border-primary/20">
                    <Shield size={14} className="text-primary" />
                    <span className="text-xs text-muted-foreground">Payment held in escrow until owner confirms & item returned</span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setBookingStep("select")}
                      className="flex-1 py-3 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground transition-all">
                      Back
                    </button>
                    <button onClick={() => setBookingStep("booked")}
                      className="flex-1 py-3 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-[#059669] transition-colors">
                      Confirm & Pay
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-5">
                  {/* Calendar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-semibold text-foreground">Select Dates — March 2026</span>
                      <Clock size={14} className="text-muted-foreground" />
                    </div>
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {CALENDAR_DAYS.map(d => (
                        <div key={d} className="text-center text-xs text-muted-foreground py-1">{d}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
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
                              h-8 w-full rounded-lg text-xs flex items-center justify-center transition-all
                              ${unavailable ? "opacity-25 cursor-not-allowed line-through text-muted-foreground" : "cursor-pointer"}
                              ${isStart || isEnd ? "bg-primary text-white font-semibold" : isSelected ? "bg-primary/15 text-primary" : "text-foreground hover:bg-secondary"}
                            `}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded bg-secondary opacity-50" />
                        <span className="text-xs text-muted-foreground">Unavailable</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded bg-primary/20" />
                        <span className="text-xs text-muted-foreground">Selected</span>
                      </div>
                    </div>
                  </div>

                  {/* Price breakdown */}
                  {numDays > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="mb-4 space-y-2 pt-4 border-t border-border">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">${item.price} × {numDays} days</span>
                        <span className="text-foreground">${subtotal}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Service fee</span>
                        <span className="text-foreground">${serviceFee}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-border">
                        <span className="font-semibold text-foreground">Total</span>
                        <span className="font-bold text-primary">${total}</span>
                      </div>
                    </motion.div>
                  )}

                  <button
                    disabled={numDays === 0}
                    onClick={() => numDays > 0 && setBookingStep("confirm")}
                    className="w-full py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-[#059669] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {numDays > 0 ? `Reserve · $${total}` : "Select dates to reserve"}
                  </button>

                  <p className="text-xs text-center text-muted-foreground mt-3">You won't be charged until the owner confirms</p>
                </div>
              )}
            </motion.div>

            {/* Safety Guarantee */}
            <div className="mt-4 rounded-xl p-4 border border-border bg-card">
              <div className="flex items-center gap-2 mb-3">
                <Shield size={16} className="text-primary" />
                <span className="text-sm font-semibold text-foreground">RentConnect Guarantee</span>
              </div>
              <ul className="space-y-1.5">
                {["Secure escrow payments", "Damage deposit protection", "24/7 dispute resolution", "Identity-verified owners"].map((g) => (
                  <li key={g} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle2 size={12} className="text-primary shrink-0" />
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
