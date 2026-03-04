import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Package, DollarSign, Star, TrendingUp, MessageSquare, Shield,
  CheckCircle2, Clock, AlertTriangle, Plus, BarChart2, Award, Zap
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { motion } from "motion/react";

const EARNINGS_DATA = [
  { month: "Oct", earnings: 210 },
  { month: "Nov", earnings: 340 },
  { month: "Dec", earnings: 290 },
  { month: "Jan", earnings: 480 },
  { month: "Feb", earnings: 390 },
  { month: "Mar", earnings: 570 },
];

const MY_LISTINGS = [
  {
    id: 1, title: "Sony FX3 Cinema Camera Kit", price: 85, views: 342,
    bookings: 18, rating: 4.97, status: "active", demand: "high",
    image: "https://images.unsplash.com/photo-1704467324293-0164f7a87187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnQlMjByZW50YWx8ZW58MXx8fHwxNzcyNTYzMTY3fDA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: 3, title: "4-Person Camping Bundle", price: 48, views: 128,
    bookings: 9, rating: 4.88, status: "active", demand: "medium",
    image: "https://images.unsplash.com/photo-1627820988643-8077d82eed7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG91dGRvb3IlMjBnZWFyfGVufDF8fHx8MTc3MjUzMzcyOXww&ixlib=rb-4.1.0&q=80&w=400",
  },
];

const MY_RENTALS = [
  {
    id: "R001", item: "Trek Marlin 7 Mountain Bike", owner: "Priya S.",
    dates: "Mar 8–11, 2026", total: 128, status: "upcoming",
    image: "https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: "R002", item: "DeWalt Power Tool Set", owner: "Derek O.",
    dates: "Feb 22–24, 2026", total: 165, status: "completed",
    image: "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZHJpbGwlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzI1NjMxNjh8MA&ixlib=rb-4.1.0&q=80&w=400",
  },
  {
    id: "R003", item: "Longboard Surfboard 9'2\"", owner: "Sofia M.",
    dates: "Feb 10–12, 2026", total: 114, status: "completed",
    image: "https://images.unsplash.com/photo-1563179705-035836e831bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJmYm9hcmQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc3MjU2MzE2OHww&ixlib=rb-4.1.0&q=80&w=400",
  },
];

const MESSAGES = [
  { id: 1, from: "Alex K.", item: "Sony FX3 Kit", message: "Hi! Is the kit available March 15-17?", time: "5m ago", unread: true },
  { id: 2, from: "Sam L.", item: "Camping Bundle", message: "Thanks so much, everything was perfect!", time: "2h ago", unread: true },
  { id: 3, from: "Priya S.", item: "Mountain Bike", message: "See you at the pickup point at 9am!", time: "1d ago", unread: false },
];

function TrustRing({ score, size = 70 }: { score: number; size?: number }) {
  const radius = (size - 10) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#00C9A7" : "#F59E0B";
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={6} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={6}
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <div className="relative z-10 text-center">
        <div style={{ color, fontFamily: "'Space Mono', monospace", fontWeight: 800, fontSize: size < 60 ? 14 : 18 }}>{score}</div>
        <div className="text-[9px] text-white/30">Trust</div>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl px-3 py-2 border border-white/10 text-sm"
        style={{ background: "#1A1D2E" }}>
        <div className="text-white/40 text-xs mb-1">{label}</div>
        <div style={{ fontWeight: 700, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>
          ${payload[0].value}
        </div>
      </div>
    );
  }
  return null;
};

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  active: { label: "Active", color: "#00C9A7", bg: "rgba(0,201,167,0.12)" },
  upcoming: { label: "Upcoming", color: "#F59E0B", bg: "rgba(245,158,11,0.12)" },
  completed: { label: "Completed", color: "#818CF8", bg: "rgba(99,102,241,0.12)" },
  disputed: { label: "Disputed", color: "#FF5757", bg: "rgba(255,87,87,0.12)" },
};

export function DashboardPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"owner" | "renter">("owner");
  const [activeSection, setActiveSection] = useState("overview");

  const totalEarnings = EARNINGS_DATA.reduce((s, d) => s + d.earnings, 0);

  const NAV_ITEMS = [
    { id: "overview", label: "Overview", icon: BarChart2 },
    { id: "listings", label: "My Listings", icon: Package },
    { id: "rentals", label: "My Rentals", icon: Clock },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "trust", label: "Trust Profile", icon: Shield },
  ];

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs text-white/30 mb-1" style={{ fontFamily: "'Space Mono', monospace" }}>Welcome back</p>
            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Jordan <span style={{ color: "#00C9A7" }}>Davis</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {/* Owner / Renter toggle */}
            <div className="flex rounded-xl border border-white/10 overflow-hidden p-1"
              style={{ background: "rgba(255,255,255,0.03)" }}>
              {(["owner", "renter"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTab(mode)}
                  className={`px-4 py-1.5 rounded-lg text-sm capitalize transition-all ${tab === mode ? "text-white" : "text-white/40 hover:text-white/70"}`}
                  style={tab === mode ? { background: "linear-gradient(135deg,rgba(0,201,167,0.2),rgba(124,58,237,0.2))", border: "1px solid rgba(0,201,167,0.25)" } : {}}
                >
                  {mode}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate("/list-item")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm transition-all active:scale-95"
              style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 600 }}
            >
              <Plus size={16} /> List Item
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[220px_1fr] gap-6">
          {/* Sidebar Nav */}
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-left transition-all ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-white/40 hover:text-white/70 hover:bg-white/5"
                }`}
                style={activeSection === item.id ? {
                  background: "linear-gradient(135deg,rgba(0,201,167,0.1),rgba(124,58,237,0.1))",
                  border: "1px solid rgba(0,201,167,0.2)"
                } : {}}
              >
                <item.icon size={16} style={activeSection === item.id ? { color: "#00C9A7" } : {}} />
                {item.label}
                {item.id === "messages" && (
                  <span className="ml-auto text-xs px-1.5 py-0.5 rounded-full"
                    style={{ background: "#FF5757", color: "white", fontSize: 10 }}>2</span>
                )}
              </button>
            ))}

            {/* Quick Trust Card */}
            <div className="mt-6 rounded-2xl p-4 border border-white/[0.08]"
              style={{ background: "rgba(255,255,255,0.02)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-white/40">Your Trust Score</span>
                <Award size={14} style={{ color: "#F59E0B" }} />
              </div>
              <TrustRing score={92} size={70} />
              <div className="mt-3">
                <div className="text-xs text-white/30 mb-2">Top 8% of users</div>
                <div className="flex flex-wrap gap-1">
                  {["✓ Email", "✓ Phone", "✓ ID", "✓ Payment"].map((b) => (
                    <span key={b} className="text-xs px-1.5 py-0.5 rounded-md"
                      style={{ background: "rgba(0,201,167,0.08)", color: "#00C9A7" }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            {activeSection === "overview" && (
              <div className="space-y-5">
                {/* Stat Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Earnings", value: `$${totalEarnings.toLocaleString()}`, icon: DollarSign, color: "#00C9A7", change: "+18%" },
                    { label: "Active Listings", value: "2", icon: Package, color: "#7C3AED", change: "All active" },
                    { label: "Avg Rating", value: "4.93★", icon: Star, color: "#F59E0B", change: "Top 5%" },
                    { label: "Repeat Renters", value: "61%", icon: TrendingUp, color: "#FF5757", change: "+8% this mo" },
                  ].map((stat) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl p-4 border border-white/[0.08]"
                      style={{ background: "rgba(255,255,255,0.02)" }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}>
                          <stat.icon size={16} style={{ color: stat.color }} />
                        </div>
                        <span className="text-xs" style={{ color: stat.color, fontFamily: "'Space Mono', monospace" }}>
                          {stat.change}
                        </span>
                      </div>
                      <div className="text-xl mb-0.5" style={{ fontWeight: 800, fontFamily: "'Space Mono', monospace", color: stat.color }}>
                        {stat.value}
                      </div>
                      <div className="text-xs text-white/40">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Earnings Chart */}
                <div className="rounded-2xl p-5 border border-white/[0.08]"
                  style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 style={{ fontWeight: 700 }}>Earnings Overview</h3>
                      <p className="text-sm text-white/40">Last 6 months</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm" style={{ color: "#00C9A7" }}>
                      <TrendingUp size={14} />
                      <span style={{ fontFamily: "'Space Mono', monospace" }}>+46% YoY</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={EARNINGS_DATA}>
                      <defs>
                        <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00C9A7" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00C9A7" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="earnings" stroke="#00C9A7" strokeWidth={2.5}
                        fill="url(#earningsGrad)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Demand Alerts */}
                <div className="rounded-2xl p-5 border border-white/[0.08]"
                  style={{ background: "rgba(245,158,11,0.03)", borderColor: "rgba(245,158,11,0.15)" }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Zap size={16} style={{ color: "#F59E0B" }} />
                    <span style={{ fontWeight: 700 }}>Smart Pricing Alerts</span>
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B" }}>Live</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { item: "Sony FX3 Camera Kit", alert: "Weekend demand up 38% — suggest $115/day", color: "#F59E0B" },
                      { item: "Camping Bundle", alert: "Spring surge detected — accept pricing at $58/day", color: "#00C9A7" },
                    ].map((a) => (
                      <div key={a.item} className="flex items-center justify-between gap-3 p-3 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.02)" }}>
                        <div>
                          <div className="text-sm" style={{ fontWeight: 600 }}>{a.item}</div>
                          <div className="text-xs text-white/40 mt-0.5">{a.alert}</div>
                        </div>
                        <button className="shrink-0 text-xs px-3 py-1.5 rounded-lg transition-all"
                          style={{ background: `${a.color}15`, color: a.color, border: `1px solid ${a.color}30` }}>
                          Apply
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeSection === "listings" && (
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 style={{ fontWeight: 700, fontSize: 18 }}>My Listings</h2>
                  <button onClick={() => navigate("/list-item")}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm"
                    style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 600 }}>
                    <Plus size={15} /> Add Listing
                  </button>
                </div>
                <div className="space-y-4">
                  {MY_LISTINGS.map((listing) => (
                    <div key={listing.id}
                      className="flex gap-4 rounded-2xl p-4 border border-white/[0.08]"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                        <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="text-sm" style={{ fontWeight: 600 }}>{listing.title}</span>
                          <span className="shrink-0 text-xs px-2 py-0.5 rounded-full"
                            style={STATUS_CONFIG[listing.status]}>
                            {STATUS_CONFIG[listing.status].label}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-white/40 mb-2">
                          <span>{listing.views} views</span>
                          <span>·</span>
                          <span>{listing.bookings} bookings</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Star size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
                            {listing.rating}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span style={{ fontWeight: 700, fontFamily: "'Space Mono', monospace", color: "#00C9A7" }}>
                            ${listing.price}/day
                          </span>
                          <button className="text-xs px-2 py-0.5 rounded-lg border border-white/10 text-white/40 hover:text-white transition-all">
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "rentals" && (
              <div>
                <h2 className="mb-5" style={{ fontWeight: 700, fontSize: 18 }}>My Rentals</h2>
                <div className="space-y-4">
                  {MY_RENTALS.map((rental) => {
                    const st = STATUS_CONFIG[rental.status];
                    return (
                      <div key={rental.id}
                        className="flex gap-4 rounded-2xl p-4 border border-white/[0.08]"
                        style={{ background: "rgba(255,255,255,0.02)" }}>
                        <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                          <img src={rental.image} alt={rental.item} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="text-sm" style={{ fontWeight: 600 }}>{rental.item}</span>
                            <span className="shrink-0 text-xs px-2 py-0.5 rounded-full"
                              style={{ background: st.bg, color: st.color }}>
                              {st.label}
                            </span>
                          </div>
                          <div className="text-xs text-white/40 mb-2">{rental.dates} · From {rental.owner}</div>
                          <div className="flex items-center gap-3">
                            <span style={{ fontWeight: 700, fontFamily: "'Space Mono', monospace", color: "white" }}>
                              ${rental.total}
                            </span>
                            {rental.status === "upcoming" && (
                              <button className="text-xs px-3 py-1 rounded-lg"
                                style={{ background: "rgba(0,201,167,0.1)", color: "#00C9A7", border: "1px solid rgba(0,201,167,0.2)" }}>
                                Message Owner
                              </button>
                            )}
                            {rental.status === "completed" && (
                              <button className="text-xs px-3 py-1 rounded-lg"
                                style={{ background: "rgba(245,158,11,0.1)", color: "#F59E0B", border: "1px solid rgba(245,158,11,0.2)" }}>
                                Leave Review
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeSection === "messages" && (
              <div>
                <h2 className="mb-5" style={{ fontWeight: 700, fontSize: 18 }}>Messages</h2>
                <div className="space-y-2">
                  {MESSAGES.map((msg) => (
                    <div key={msg.id}
                      className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer hover:border-white/20 transition-all ${msg.unread ? "border-white/15" : "border-white/[0.06]"}`}
                      style={{ background: msg.unread ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.01)" }}>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-sm"
                        style={{ background: "linear-gradient(135deg,#00C9A7,#7C3AED)", fontWeight: 700 }}>
                        {msg.from.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-sm" style={{ fontWeight: 600 }}>{msg.from}</span>
                          <span className="text-xs text-white/30">{msg.time}</span>
                        </div>
                        <div className="text-xs text-white/40 mb-1">Re: {msg.item}</div>
                        <p className="text-sm text-white/60 truncate">{msg.message}</p>
                      </div>
                      {msg.unread && <div className="w-2 h-2 rounded-full shrink-0 mt-2" style={{ background: "#FF5757" }} />}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "trust" && (
              <div className="space-y-5">
                {/* Trust Score Header */}
                <div className="rounded-2xl p-6 border border-white/[0.08]"
                  style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="flex items-center gap-6 mb-6">
                    <TrustRing score={92} size={90} />
                    <div>
                      <h2 style={{ fontWeight: 800, fontSize: 22 }}>Trust Score: 92</h2>
                      <p className="text-white/40 text-sm">You're in the top 8% of all RentConnect users</p>
                      <div className="flex items-center gap-2 mt-2">
                        {["⭐ Top Owner", "✓ Verified"].map((badge) => (
                          <span key={badge} className="text-xs px-2.5 py-1 rounded-full"
                            style={{ background: "rgba(245,158,11,0.12)", color: "#F59E0B" }}>
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Verification Checklist */}
                  <div className="space-y-3">
                    <h3 className="text-sm mb-4" style={{ fontWeight: 700 }}>Identity Verifications</h3>
                    {[
                      { label: "Email Address", done: true, points: "+10" },
                      { label: "Phone Number", done: true, points: "+10" },
                      { label: "Government ID", done: true, points: "+25" },
                      { label: "Payment Method", done: true, points: "+15" },
                      { label: "LinkedIn Profile", done: true, points: "+8" },
                      { label: "Facebook Profile", done: false, points: "+8" },
                      { label: "Instagram Profile", done: false, points: "+8" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl"
                        style={{ background: "rgba(255,255,255,0.02)" }}>
                        <CheckCircle2 size={16} style={{ color: item.done ? "#00C9A7" : "rgba(255,255,255,0.15)" }} />
                        <span className={`flex-1 text-sm ${item.done ? "text-white/80" : "text-white/35"}`}>{item.label}</span>
                        <span className="text-xs" style={{ fontFamily: "'Space Mono', monospace", color: item.done ? "#00C9A7" : "#F59E0B" }}>
                          {item.done ? item.points : `Earn ${item.points}`}
                        </span>
                        {!item.done && (
                          <button className="text-xs px-2.5 py-1 rounded-lg"
                            style={{ background: "rgba(0,201,167,0.1)", color: "#00C9A7" }}>
                            Connect
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rating Breakdown */}
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: "As Owner", rating: 4.9, reviews: 57, color: "#00C9A7" },
                    { title: "As Renter", rating: 4.7, reviews: 34, color: "#7C3AED" },
                  ].map((r) => (
                    <div key={r.title} className="rounded-2xl p-5 border border-white/[0.08]"
                      style={{ background: "rgba(255,255,255,0.02)" }}>
                      <div className="text-sm text-white/50 mb-3">{r.title}</div>
                      <div className="flex items-baseline gap-2 mb-1">
                        <span style={{ fontSize: 32, fontWeight: 800, fontFamily: "'Space Mono', monospace", color: r.color }}>{r.rating}</span>
                        <Star size={18} style={{ fill: r.color, color: r.color }} />
                      </div>
                      <div className="text-sm text-white/40">{r.reviews} reviews</div>
                      <div className="mt-3 space-y-1.5">
                        {[5, 4, 3].map((stars) => {
                          const pct = stars === 5 ? 78 : stars === 4 ? 18 : 4;
                          return (
                            <div key={stars} className="flex items-center gap-2">
                              <span className="text-xs text-white/30 w-2">{stars}</span>
                              <div className="flex-1 h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: r.color }} />
                              </div>
                              <span className="text-xs text-white/30 w-6">{pct}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dispute History */}
                <div className="rounded-2xl p-5 border border-white/[0.08]"
                  style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle size={16} style={{ color: "#F59E0B" }} />
                    <h3 style={{ fontWeight: 700 }}>Dispute History</h3>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl"
                    style={{ background: "rgba(0,201,167,0.06)", border: "1px solid rgba(0,201,167,0.15)" }}>
                    <CheckCircle2 size={20} style={{ color: "#00C9A7" }} />
                    <div>
                      <div className="text-sm" style={{ fontWeight: 600 }}>Zero disputes on record</div>
                      <div className="text-xs text-white/40">Your 98.7% dispute-free rate earns you trust bonuses</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
