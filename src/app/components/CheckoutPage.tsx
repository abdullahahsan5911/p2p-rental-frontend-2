import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { Shield, Lock, CreditCard, ChevronLeft, CheckCircle } from "lucide-react";

interface LocationState {
  listingId: number;
  startDay: number;
  endDay: number;
  numDays: number;
  subtotal: number;
  serviceFee: number;
  total: number;
  deposit: number;
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as LocationState) ?? { numDays: 2, subtotal: 100, serviceFee: 10, total: 110, deposit: 150 };

  const [method, setMethod] = useState<"card" | "paypal">("card");
  const [form, setForm] = useState({ cardNumber: "", expiry: "", cvv: "", name: "" });
  const [submitting, setSubmitting] = useState(false);

  const grandTotal = (state.total ?? 0) + (state.deposit ?? 0);

  const handle = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePay = () => {
    setSubmitting(true);
    setTimeout(() => navigate("/booking-confirmation", { state }), 1800);
  };

  const cardReady = method === "paypal" || (form.cardNumber.replace(/\s/g, "").length >= 15 && form.expiry.length >= 4 && form.cvv.length >= 3 && form.name.length >= 2);

  const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (v: string) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8 py-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ChevronLeft size={15} /> Back
        </button>

        <div className="flex items-center gap-2 mb-8">
          <Lock size={16} className="text-primary" />
          <h1 className="text-[1.4rem] font-bold text-foreground">Secure checkout</h1>
          <span className="ml-auto text-[11px] text-muted-foreground border border-border rounded px-2 py-0.5 flex items-center gap-1"><Shield size={10} className="text-green-500" /> SSL Encrypted</span>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          {/* Payment form */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-semibold text-foreground mb-4">Payment method</h2>
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setMethod("card")}
                className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-colors ${method === "card" ? "border-primary bg-primary/5 text-primary" : "border-border text-foreground hover:bg-accent"}`}
              >
                <CreditCard size={15} className="inline mr-1.5 -mt-0.5" /> Credit / Debit Card
              </button>
              <button
                onClick={() => setMethod("paypal")}
                className={`flex-1 py-3 rounded-xl text-sm font-medium border transition-colors ${method === "paypal" ? "border-primary bg-primary/5 text-primary" : "border-border text-foreground hover:bg-accent"}`}
              >
                PayPal
              </button>
            </div>

            {method === "card" ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">Cardholder name</label>
                  <input name="name" value={form.name} onChange={handle} placeholder="Jane Smith"
                    className="w-full border border-border bg-background rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">Card number</label>
                  <input name="cardNumber" value={formatCard(form.cardNumber)} onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                    placeholder="1234 5678 9012 3456" maxLength={19}
                    className="w-full border border-border bg-background rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Expiry date</label>
                    <input name="expiry" value={formatExpiry(form.expiry)} onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                      placeholder="MM/YY" maxLength={5}
                      className="w-full border border-border bg-background rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">CVV</label>
                    <input name="cvv" value={form.cvv} onChange={handle} placeholder="123" maxLength={4} type="password"
                      className="w-full border border-border bg-background rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground text-sm">
                <div className="text-3xl mb-2">🅿️</div>
                You will be redirected to PayPal to complete your payment securely.
              </div>
            )}

            <div className="mt-6 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex gap-2 text-[12px] text-emerald-700 dark:text-emerald-400">
              <Shield size={14} className="shrink-0 mt-0.5" />
              Your payment is protected by RentConnect Escrow. Funds are only released to the owner after successful item pickup.
            </div>
          </div>

          {/* Order summary */}
          <div>
            <div className="bg-card border border-border rounded-2xl p-5 sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Order summary</h3>
              <div className="space-y-2 text-sm text-muted-foreground mb-3">
                <div className="flex justify-between">
                  <span>Rental ({state.numDays ?? 0} days)</span>
                  <span className="text-foreground">${state.subtotal ?? 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service fee</span>
                  <span className="text-foreground">${state.serviceFee ?? 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>Security deposit</span>
                  <span className="text-foreground">${state.deposit ?? 0}</span>
                </div>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-bold text-foreground mb-5">
                <span>Total</span>
                <span className="text-primary text-lg">${grandTotal}</span>
              </div>

              <button
                onClick={handlePay}
                disabled={!cardReady || submitting}
                className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing...</>
                ) : (
                  <><Lock size={14} /> Confirm & Pay ${grandTotal}</>
                )}
              </button>

              <div className="flex flex-wrap gap-3 justify-center mt-4">
                {["Visa", "Mastercard", "Amex", "PayPal"].map((b) => (
                  <span key={b} className="text-[11px] text-muted-foreground border border-border rounded px-2 py-0.5">{b}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
