import { useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

const FAQ_DATA = [
  {
    section: "Getting Started",
    items: [
      { q: "Is RentConnect free to join?", a: "Yes — creating an account and browsing listings is completely free. RentConnect only charges a small service fee (10%) when a booking is completed." },
      { q: "How do I verify my identity?", a: "Go to Dashboard → Trust Profile → Identity Verifications. You can verify via email, phone, government ID, and social profiles. Each step increases your Trust Score." },
      { q: "Who can list items?", a: "Any verified user can list items. You must have a confirmed email plus phone number before your first listing goes live." },
    ],
  },
  {
    section: "Rentals & Booking",
    items: [
      { q: "How does the booking process work?", a: "Browse listings, select your dates, and send a request. The owner has 24 hours to accept. Once accepted, payment is captured and held in escrow until the rental is complete." },
      { q: "Can I instant-book without owner approval?", a: "Some owners enable Instant Booking for trusted renters with a Trust Score above 80. Look for the ⚡ Instant badge on listings." },
      { q: "What happens if an owner cancels?", a: "You receive a full refund immediately, plus a booking credit for the inconvenience. Repeat cancellations by owners trigger a review of their listing." },
      { q: "Can I extend a rental?", a: "Yes — message the owner directly through the platform. If they agree, they can update the booking dates. Any additional charges are processed automatically." },
    ],
  },
  {
    section: "Payments",
    items: [
      { q: "What payment methods are accepted?", a: "Visa, Mastercard, American Express, Apple Pay, Google Pay, and PayPal. All transactions are secured via Stripe." },
      { q: "When am I charged?", a: "Pre-authorisation happens at booking acceptance. The charge is fully captured once the rental period begins." },
      { q: "How do owners receive payouts?", a: "Payouts are sent 24 hours after the rental ends (assuming no dispute). Supported payout methods: bank transfer, PayPal, and Stripe." },
      { q: "What is the service fee?", a: "Renters pay a 10% service fee on the rental total. Owners pay a 3% fee on each payout. There are no hidden charges." },
    ],
  },
  {
    section: "Trust & Safety",
    items: [
      { q: "What is the Trust Score?", a: "Trust Score (0–100) reflects your verified identity, review history, rental track record, and community standing. Higher scores unlock better rates and instant booking." },
      { q: "What if the item is damaged?", a: "Report damage via the booking page within 24 hours of return. Both parties can submit evidence. Our Safety team mediates and can release part or all of the security deposit." },
      { q: "How are disputes resolved?", a: "Our dedicated Dispute Resolution team reviews evidence from both sides and reaches a decision within 48 hours. Decisions consider photos, messages, and listing descriptions." },
      { q: "Can I report a suspicious listing?", a: "Yes — on any listing page, tap the ⋯ menu and select 'Report Listing'. All reports are reviewed within 24 hours." },
    ],
  },
  {
    section: "For Owners",
    items: [
      { q: "How do I set my price?", a: "You can set a fixed daily rate or enable Auto-Pricing, which adjusts your rate based on local demand signals (weekends, events, seasonality)." },
      { q: "Can I block dates on my listing?", a: "Yes — use the Listing Calendar in your dashboard to mark any dates as unavailable. Changes take effect immediately." },
      { q: "What if a renter doesn't return on time?", a: "Message them through the platform. If unresponsive after 2 hours past the agreed return, contact our support team and we'll escalate immediately." },
    ],
  },
];

export function FAQPage() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (key: string) => setOpen(open === key ? null : key);

  const filtered = FAQ_DATA.map((section) => ({
    ...section,
    items: section.items.filter(
      (item) =>
        !query ||
        item.q.toLowerCase().includes(query.toLowerCase()) ||
        item.a.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((section) => section.items.length > 0);

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-16">
        <div className="max-w-[800px] mx-auto px-6 text-center">
          <h1 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-foreground mb-3">Frequently Asked Questions</h1>
          <p className="text-muted-foreground mb-8">Everything you need to know about renting and listing on RentConnect.</p>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-background max-w-lg mx-auto">
            <Search size={16} className="text-muted-foreground shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions…"
              className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </section>

      <div className="max-w-[800px] mx-auto px-6 py-16 space-y-12">
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground">No results for "{query}". Try a different term or <a href="/contact" className="text-primary hover:underline">contact support</a>.</p>
        )}
        {filtered.map((section) => (
          <div key={section.section}>
            <h2 className="text-[1.1rem] font-bold text-foreground mb-4 uppercase tracking-wide text-primary">{section.section}</h2>
            <div className="space-y-2">
              {section.items.map((item) => {
                const key = section.section + item.q;
                const isOpen = open === key;
                return (
                  <div key={key} className="rounded-xl border border-border bg-card overflow-hidden">
                    <button
                      onClick={() => toggle(key)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[15px] font-medium text-foreground">{item.q}</span>
                      {isOpen ? <ChevronUp size={16} className="text-muted-foreground shrink-0" /> : <ChevronDown size={16} className="text-muted-foreground shrink-0" />}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
