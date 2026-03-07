import { useState } from "react";
import { Mail, Phone, MapPin, MessageSquare, Clock, CheckCircle2, Send, ChevronDown } from "lucide-react";

const TOPICS = ["General Inquiry", "Booking Issue", "Billing / Payment", "Report a Listing", "Dispute Resolution", "Safety Concern", "Press & Media", "Other"];

const CONTACT_CARDS = [
  {
    icon: MessageSquare,
    title: "Live Chat",
    desc: "Chat with a real support agent in under 2 minutes.",
    action: "Start Chat",
    badge: "Fastest",
  },
  {
    icon: Mail,
    title: "Email Support",
    desc: "Detailed issues handled by email within 4 hours.",
    action: "support@rentconnect.io",
    badge: null,
  },
  {
    icon: Phone,
    title: "Phone",
    desc: "Call us for urgent booking issues or disputes.",
    action: "+1 (800) 555-0192",
    badge: "Urgent only",
  },
];

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !topic || !message) return;
    setSent(true);
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-16">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-secondary text-[12px] font-medium uppercase tracking-[0.04em] text-muted-foreground mb-5">
            Get in touch
          </span>
          <h1 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-foreground mb-3">We're here to help</h1>
          <p className="text-muted-foreground max-w-md mx-auto">Real humans, fast responses. Reach us any way that works for you.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-[13px] text-muted-foreground">
            <Clock size={14} className="text-primary" />
            Average response time: <span className="font-medium text-foreground ml-1">&lt; 2 hours</span>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16">
        {/* Contact cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {CONTACT_CARDS.map(({ icon: Icon, title, desc, action, badge }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6 relative">
              {badge && (
                <span className="absolute top-4 right-4 text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{badge}</span>
              )}
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{desc}</p>
              <span className="text-sm font-medium text-primary">{action}</span>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-[1.4rem] font-bold text-foreground mb-6">Send us a message</h2>
            {sent ? (
              <div className="rounded-xl border border-border bg-card p-10 text-center">
                <CheckCircle2 size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Message sent!</h3>
                <p className="text-muted-foreground text-sm">We'll get back to you at <strong className="text-foreground">{email}</strong> within 4 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                    <input
                      value={name} onChange={(e) => setName(e.target.value)} required
                      placeholder="Jordan Davis"
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                    <input
                      type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Topic</label>
                  <div className="relative">
                    <select
                      value={topic} onChange={(e) => setTopic(e.target.value)} required
                      className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm outline-none focus:border-primary transition-colors appearance-none"
                    >
                      <option value="">Select a topic…</option>
                      {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                  <textarea
                    value={message} onChange={(e) => setMessage(e.target.value)} required rows={5}
                    placeholder="Describe your issue or question in detail…"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-primary text-white font-medium hover:bg-[#059669] transition-colors">
                  <Send size={15} /> Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Office Hours</h3>
              <div className="space-y-2 text-sm">
                {[
                  { day: "Monday – Friday", hours: "9:00 AM – 8:00 PM EST" },
                  { day: "Saturday", hours: "10:00 AM – 6:00 PM EST" },
                  { day: "Sunday", hours: "12:00 PM – 5:00 PM EST" },
                ].map((row) => (
                  <div key={row.day} className="flex justify-between">
                    <span className="text-muted-foreground">{row.day}</span>
                    <span className="font-medium text-foreground">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Headquarters</h3>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">RentConnect Inc.</p>
                  <p>340 Pine Street, Suite 800</p>
                  <p>San Francisco, CA 94104</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <h3 className="font-semibold text-foreground mb-2">Urgent Dispute?</h3>
              <p className="text-sm text-muted-foreground mb-3">If you're in an active dispute or safety situation, use our priority line for immediate help.</p>
              <span className="text-sm font-semibold text-primary">+1 (800) 555-0911</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
