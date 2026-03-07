export function RefundPage() {
  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[800px] mx-auto px-6 lg:px-8 py-16">
        <div className="mb-10">
          <div className="text-[12px] uppercase tracking-[0.04em] font-semibold text-primary mb-2">Legal</div>
          <h1 className="text-[2rem] font-bold text-foreground mb-2">Refund Policy</h1>
          <p className="text-muted-foreground text-sm">Last updated: March 1, 2025</p>
        </div>

        {/* Summary cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {[
            { title: "Full refund", desc: "Cancel 48+ hours before rental start", color: "border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-700" },
            { title: "50% refund", desc: "Cancel 24–48 hours before start", color: "border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-700" },
            { title: "No refund", desc: "Cancel less than 24 hours before start", color: "border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-700" },
          ].map((c) => (
            <div key={c.title} className={`rounded-2xl border p-4 ${c.color}`}>
              <div className="font-bold text-foreground text-[15px] mb-1">{c.title}</div>
              <div className="text-[13px] text-muted-foreground">{c.desc}</div>
            </div>
          ))}
        </div>

        <div className="space-y-8 text-[15px] leading-relaxed">
          {[
            {
              title: "Cancellation by renter",
              body: "If you cancel a confirmed booking more than 48 hours before the rental start time, you will receive a full refund of the rental fee (excluding the service fee). Cancellations made between 24 and 48 hours before the start time will receive a 50% refund. Cancellations made less than 24 hours before the start time are non-refundable."
            },
            {
              title: "Cancellation by owner",
              body: "If the item owner cancels a confirmed booking for any reason, the renter will receive a full refund including service fees. Owners who repeatedly cancel bookings may have their listings suspended or removed from the platform."
            },
            {
              title: "Security deposit refunds",
              body: "Security deposits are held in escrow during the rental period. The deposit will be fully refunded within 2 business days of the rental end date, provided the item is returned in the same condition it was received. If the owner reports damage, the deposit will be held while RentConnect mediates the dispute."
            },
            {
              title: "Damaged or missing items",
              body: "If an item is returned damaged, the owner must file a damage claim within 48 hours of return. RentConnect will review evidence provided by both parties and may release all or part of the security deposit to the owner. Renters are liable for damage beyond normal wear and tear."
            },
            {
              title: "Item not as described",
              body: "If the item you receive is materially different from what was described in the listing, contact RentConnect Support within 4 hours of pickup. We will investigate and may issue a full refund if the claim is validated. Do not use the item if you believe it is unsafe."
            },
            {
              title: "Service fee",
              body: "The 10% service fee is non-refundable except in cases where the owner cancels the booking or the item is materially not as described. In those cases, the full amount including service fee is refunded."
            },
            {
              title: "How to request a refund",
              body: "To request a refund, go to My Bookings, select the relevant booking, and click 'Request Refund'. You can also contact support at support@rentconnect.com. Refunds are processed within 3–5 business days depending on your payment method."
            },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-[1.05rem] font-semibold text-foreground mb-2">{section.title}</h2>
              <p className="text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
