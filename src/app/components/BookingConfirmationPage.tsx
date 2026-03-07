import { useNavigate, useLocation } from "react-router";
import { CheckCircle, Calendar, MessageSquare, LayoutDashboard, Shield, Star } from "lucide-react";

export function BookingConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as any) ?? {};
  const ref = "RC-" + Math.random().toString(36).substring(2, 8).toUpperCase();

  return (
    <div className="pt-16 min-h-screen bg-background flex items-start justify-center">
      <div className="max-w-[560px] w-full mx-auto px-6 py-16 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-primary" />
        </div>
        <h1 className="text-[1.8rem] font-bold text-foreground mb-2">Booking confirmed!</h1>
        <p className="text-muted-foreground mb-6">Your payment is secured in escrow and the owner has been notified. You'll receive a confirmation email shortly.</p>

        <div className="bg-card border border-border rounded-2xl p-5 text-left mb-6">
          <div className="text-[11px] text-muted-foreground mb-1">Booking reference</div>
          <div className="text-[1.15rem] font-bold text-primary tracking-wider mb-4">{ref}</div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <div className="text-muted-foreground text-[11px]">Rental period</div>
              <div className="font-medium text-foreground flex items-center gap-1.5 mt-0.5">
                <Calendar size={13} className="text-primary" />
                {state.numDays ?? 1} day{(state.numDays ?? 1) !== 1 ? "s" : ""}
              </div>
            </div>
            <div>
              <div className="text-muted-foreground text-[11px]">Total paid</div>
              <div className="font-medium text-foreground mt-0.5">${(state.total ?? 0) + (state.deposit ?? 0)}</div>
            </div>
            <div>
              <div className="text-muted-foreground text-[11px]">Security deposit</div>
              <div className="font-medium text-foreground mt-0.5">${state.deposit ?? 0} (refundable)</div>
            </div>
            <div>
              <div className="text-muted-foreground text-[11px]">Protection</div>
              <div className="font-medium text-primary flex items-center gap-1 mt-0.5">
                <Shield size={12} /> Escrow active
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl p-4 text-left mb-6 text-[13px] text-amber-800 dark:text-amber-300">
          <div className="font-semibold mb-1">Next steps</div>
          <ol className="list-decimal list-inside space-y-1 text-amber-700 dark:text-amber-400">
            <li>The owner will confirm and share pickup instructions within 24 hours.</li>
            <li>Meet at the agreed handoff location on your start date.</li>
            <li>Inspect the item and confirm pickup in the app.</li>
            <li>Return by the end date and confirm return.</li>
            <li>Your deposit is released within 48 hours after return confirmation.</li>
          </ol>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={() => navigate("/messages")}
            className="flex-1 py-3 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors flex items-center justify-center gap-2">
            <MessageSquare size={15} /> Message Owner
          </button>
          <button onClick={() => navigate("/my-bookings")}
            className="flex-1 py-3 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors flex items-center justify-center gap-2">
            <Calendar size={15} /> My Bookings
          </button>
          <button onClick={() => navigate("/dashboard")}
            className="flex-1 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
            <LayoutDashboard size={15} /> Dashboard
          </button>
        </div>

        <div className="mt-8 text-[12px] text-muted-foreground flex items-center justify-center gap-1">
          <Star size={11} className="text-amber-400" />
          Remember to leave a review after your rental — it helps the community!
        </div>
      </div>
    </div>
  );
}
