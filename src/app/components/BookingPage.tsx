import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useStore } from "../../data/store";
import { ChevronLeft, Shield, Star, MapPin, CalendarDays, Info } from "lucide-react";

const UNAVAILABLE = [3, 4, 10, 11, 17, 22, 23];

export function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings } = useStore();
  const item = listings.find((l) => String(l.id) === id) ?? listings[0];

  const [startDay, setStartDay] = useState<number | null>(null);
  const [endDay, setEndDay] = useState<number | null>(null);

  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const selectedDays =
    startDay && endDay
      ? days.filter((d) => d >= Math.min(startDay, endDay) && d <= Math.max(startDay, endDay))
      : startDay
      ? [startDay]
      : [];
  const numDays = selectedDays.length;
  const subtotal = numDays * item.price;
  const serviceFee = Math.round(subtotal * 0.1);
  const refundableDeposit = item.price * 2;
  const total = subtotal + serviceFee;

  const handleDay = (day: number) => {
    if (UNAVAILABLE.includes(day)) return;
    if (!startDay || (startDay && endDay)) {
      setStartDay(day);
      setEndDay(null);
    } else {
      if (day < startDay) { setEndDay(startDay); setStartDay(day); }
      else setEndDay(day);
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ChevronLeft size={15} /> Back
        </button>

        <h1 className="text-[1.5rem] font-bold text-foreground mb-8">Book this item</h1>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          {/* Calendar */}
          <div>
            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
              <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <CalendarDays size={16} className="text-primary" /> Select dates
              </h2>
              <div className="text-[12px] text-muted-foreground mb-3">Click a start date, then an end date. Grey days are unavailable.</div>
              <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {["M","T","W","T","F","S","S"].map((d, i) => (
                  <div key={i} className="text-[11px] font-medium text-muted-foreground py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((day) => {
                  const unavail = UNAVAILABLE.includes(day);
                  const selected = selectedDays.includes(day);
                  return (
                    <button
                      key={day}
                      onClick={() => handleDay(day)}
                      disabled={unavail}
                      className={`rounded-lg py-2 text-sm font-medium transition-colors ${
                        unavail ? "text-muted-foreground/40 cursor-not-allowed line-through" :
                        selected ? "bg-primary text-white" :
                        "hover:bg-accent text-foreground"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              {startDay && !endDay && (
                <div className="mt-3 text-[12px] text-primary font-medium">Now click an end date</div>
              )}
              {startDay && endDay && (
                <div className="mt-3 text-[12px] text-muted-foreground">
                  {numDays} day{numDays !== 1 ? "s" : ""} selected — {new Date(2025, 2, startDay).toLocaleDateString("en-US",{month:"short",day:"numeric"})} → {new Date(2025, 2, endDay).toLocaleDateString("en-US",{month:"short",day:"numeric"})}
                </div>
              )}
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl p-4 flex gap-3">
              <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="text-[13px] font-semibold text-amber-800 dark:text-amber-300 mb-0.5">Refundable deposit</div>
                <div className="text-[12px] text-amber-700 dark:text-amber-400">
                  A ${refundableDeposit} security deposit is held in escrow and returned within 48 hours after the rental period ends with no damage reported.
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              <div className="flex gap-3 mb-5">
                <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                <div>
                  <div className="font-medium text-foreground text-sm leading-tight mb-1">{item.title}</div>
                  <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
                    <MapPin size={11} /> {item.location}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
                    <span className="text-[12px] font-medium">{item.rating}</span>
                    <Shield size={11} className="text-primary ml-1" />
                    <span className="text-[12px] text-primary font-medium">{item.trustScore}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-4 mb-4 space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>${item.price}/day × {numDays} day{numDays !== 1 ? "s" : ""}</span>
                  <span className="text-foreground font-medium">${subtotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Service fee (10%)</span>
                  <span className="text-foreground font-medium">${serviceFee}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Refundable deposit</span>
                  <span className="text-foreground font-medium">${refundableDeposit}</span>
                </div>
              </div>

              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground mb-5">
                <span>Total due today</span>
                <span className="text-primary text-lg">${total + refundableDeposit}</span>
              </div>

              <button
                disabled={!startDay || !endDay}
                onClick={() => navigate("/checkout", { state: { listingId: item.id, startDay, endDay, numDays, subtotal, serviceFee, total, deposit: refundableDeposit } })}
                className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors"
              >
                {startDay && endDay ? "Proceed to Checkout" : "Select dates to continue"}
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-muted-foreground">
                <Shield size={11} className="text-primary" /> Secured by RentConnect Escrow
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
