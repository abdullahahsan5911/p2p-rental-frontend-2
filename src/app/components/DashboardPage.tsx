import { useState } from "react";
import { useNavigate } from "react-router";
import { useStore } from "../../data/store";
import {
  Package, DollarSign, Star, TrendingUp, MessageSquare, Shield,
  CheckCircle2, Clock, AlertTriangle, Plus, BarChart2, Award, Zap
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

const STATUS_CONFIG: Record<string, { label: string; colorClass: string; bgClass: string }> = {
  active: { label: "Active", colorClass: "text-emerald-600 dark:text-emerald-400", bgClass: "bg-emerald-50 dark:bg-emerald-900/20" },
  upcoming: { label: "Upcoming", colorClass: "text-amber-600 dark:text-amber-400", bgClass: "bg-amber-50 dark:bg-amber-900/20" },
  completed: { label: "Completed", colorClass: "text-[#6B7280]", bgClass: "bg-secondary" },
  disputed: { label: "Disputed", colorClass: "text-red-600 dark:text-red-400", bgClass: "bg-red-50 dark:bg-red-900/20" },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg px-3 py-2 border border-border bg-card shadow-md text-sm">
        <div className="text-muted-foreground text-xs mb-1">{label}</div>
        <div className="font-semibold text-primary">${payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export function DashboardPage() {
  const navigate = useNavigate();
  const { listings, rentals, messages, earningsData, user } = useStore();
  const myListings = listings.filter((l) => l.ownedByUser);
  const [tab, setTab] = useState<"owner" | "renter">("owner");
  const [activeSection, setActiveSection] = useState("overview");

  const totalEarnings = earningsData.reduce((s, d) => s + d.earnings, 0);

  const NAV_ITEMS = [
    { id: "overview", label: "Overview", icon: BarChart2 },
    { id: "listings", label: "My Listings", icon: Package },
    { id: "rentals", label: "My Rentals", icon: Clock },
    { id: "messages", label: "Messages", icon: MessageSquare },
    { id: "trust", label: "Trust Profile", icon: Shield },
  ];

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[12px] uppercase tracking-[0.04em] font-medium text-muted-foreground mb-1">Welcome back</p>
            <h1 className="text-[28px] font-semibold text-foreground">
              {user.firstName} <span className="text-primary">{user.lastName}</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex rounded-lg border border-border overflow-hidden bg-card">
              {(["owner", "renter"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setTab(mode)}
                  className={"px-4 py-2 text-sm capitalize transition-colors " + (tab === mode ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground")}
                >
                  {mode}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate("/list-item")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors"
            >
              <Plus size={15} /> List Item
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-[220px_1fr] gap-6">
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={"w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-left font-medium transition-colors " + (activeSection === item.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-accent")}
              >
                <item.icon size={16} />
                {item.label}
                {item.id === "messages" && (
                  <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full bg-red-500 text-white">2</span>
                )}
              </button>
            ))}

            <div className="mt-6 rounded-xl p-4 border border-border bg-card">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12px] font-medium text-muted-foreground uppercase tracking-[0.04em]">Trust Score</span>
                <Award size={14} className="text-[#F59E0B]" />
              </div>
              <div className="text-[32px] font-bold text-primary mb-1">{user.trustScore}</div>
              <div className="text-[12px] text-muted-foreground mb-3">{user.topRank} of users</div>
              <div className="flex flex-wrap gap-1">
                {["Email", "Phone", "Gov ID", "Payment"].map((b) => (
                  <span key={b} className="text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary">{b}</span>
                ))}
              </div>
            </div>
          </div>

          <div>
            {activeSection === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Earnings", value: "$" + totalEarnings.toLocaleString(), icon: DollarSign, change: "+18%" },
                    { label: "Active Listings", value: "2", icon: Package, change: "All active" },
                    { label: "Avg Rating", value: "4.93", icon: Star, change: "Top 5%" },
                    { label: "Repeat Renters", value: "61%", icon: TrendingUp, change: "+8% this mo" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl p-4 border border-border bg-card">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <stat.icon size={16} className="text-primary" />
                        </div>
                        <span className="text-[12px] font-medium text-primary">{stat.change}</span>
                      </div>
                      <div className="text-[22px] font-bold text-foreground mb-0.5">{stat.value}</div>
                      <div className="text-[13px] text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl p-5 border border-border bg-card">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="text-[16px] font-semibold text-foreground">Earnings Overview</h3>
                      <p className="text-[13px] text-muted-foreground">Last 6 months</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-primary font-medium">
                      <TrendingUp size={14} />
                      <span>+46% YoY</span>
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={earningsData}>
                      <defs>
                        <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                      <YAxis hide />
                      <Tooltip content={<CustomTooltip />} />
                      <Area type="monotone" dataKey="earnings" stroke="#10B981" strokeWidth={2} fill="url(#earningsGrad)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-xl p-5 border border-[#F59E0B]/30 bg-amber-50 dark:bg-amber-900/10">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap size={16} className="text-[#F59E0B]" />
                    <span className="text-[15px] font-semibold text-foreground">Smart Pricing Alerts</span>
                    <span className="ml-auto text-[11px] px-2 py-0.5 rounded-full bg-[#F59E0B]/15 text-[#F59E0B] font-medium">Live</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { item: "Sony FX3 Camera Kit", alert: "Weekend demand up 38% - suggest $115/day" },
                      { item: "Camping Bundle", alert: "Spring surge detected - accept pricing at $58/day" },
                    ].map((a) => (
                      <div key={a.item} className="flex items-center justify-between gap-3 p-3 rounded-lg bg-card border border-border">
                        <div>
                          <div className="text-[14px] font-medium text-foreground">{a.item}</div>
                          <div className="text-[13px] text-muted-foreground mt-0.5">{a.alert}</div>
                        </div>
                        <button className="shrink-0 text-[13px] px-3 py-1.5 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors">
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
                  <h2 className="text-[18px] font-semibold text-foreground">My Listings</h2>
                  <button onClick={() => navigate("/list-item")}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors">
                    <Plus size={14} /> Add Listing
                  </button>
                </div>
                <div className="space-y-4">
                  {myListings.map((listing) => {
                    const st = STATUS_CONFIG[listing.status];
                    return (
                      <div key={listing.id} className="flex gap-4 rounded-xl p-4 border border-border bg-card">
                        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                          <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="text-[14px] font-medium text-foreground">{listing.title}</span>
                            <span className={"shrink-0 text-[11px] px-2 py-0.5 rounded-full font-medium " + st.colorClass + " " + st.bgClass}>
                              {st.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-[13px] text-muted-foreground mb-2">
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
                            <span className="text-[15px] font-semibold text-primary">${listing.price}/day</span>
                            <button className="text-[12px] px-2.5 py-1 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeSection === "rentals" && (
              <div>
                <h2 className="text-[18px] font-semibold text-foreground mb-5">My Rentals</h2>
                <div className="space-y-4">
                  {rentals.map((rental) => {
                    const st = STATUS_CONFIG[rental.status];
                    return (
                      <div key={rental.id} className="flex gap-4 rounded-xl p-4 border border-border bg-card">
                        <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                          <img src={rental.image} alt={rental.item} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="text-[14px] font-medium text-foreground">{rental.item}</span>
                            <span className={"shrink-0 text-[11px] px-2 py-0.5 rounded-full font-medium " + st.colorClass + " " + st.bgClass}>
                              {st.label}
                            </span>
                          </div>
                          <div className="text-[13px] text-muted-foreground mb-2">{rental.dates} From {rental.owner}</div>
                          <div className="flex items-center gap-3">
                            <span className="text-[15px] font-semibold text-foreground">${rental.total}</span>
                            {rental.status === "upcoming" && (
                              <button className="text-[12px] px-3 py-1 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors">
                                Message Owner
                              </button>
                            )}
                            {rental.status === "completed" && (
                              <button className="text-[12px] px-3 py-1 rounded-lg bg-secondary text-muted-foreground hover:text-foreground font-medium transition-colors border border-border">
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
                <h2 className="text-[18px] font-semibold text-foreground mb-5">Messages</h2>
                <div className="space-y-2">
                  {messages.map((msg) => (
                    <div key={msg.id}
                      className={"flex items-start gap-4 p-4 rounded-xl border cursor-pointer hover:shadow-sm transition-all " + (msg.unread ? "border-border bg-card" : "border-border bg-background")}>
                      <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center shrink-0 text-white text-sm font-bold">
                        {msg.from.split(" ").map((n: string) => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[14px] font-medium text-foreground">{msg.from}</span>
                          <span className="text-[12px] text-muted-foreground">{msg.time}</span>
                        </div>
                        <div className="text-[12px] text-muted-foreground mb-1">Re: {msg.item}</div>
                        <p className="text-[13px] text-muted-foreground truncate">{msg.message}</p>
                      </div>
                      {msg.unread && <div className="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-2" />}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === "trust" && (
              <div className="space-y-6">
                <div className="rounded-xl p-6 border border-border bg-card">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-[48px] font-bold text-primary leading-none">{user.trustScore}</div>
                      <div className="text-[12px] text-muted-foreground mt-1">Trust Score</div>
                    </div>
                    <div>
                      <h2 className="text-[20px] font-semibold text-foreground mb-1">Excellent standing</h2>
                      <p className="text-[14px] text-muted-foreground mb-3">{user.topRank} of all RentConnect users</p>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-[#F59E0B] font-medium">Top Owner</span>
                        <span className="text-[12px] px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">Verified</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[14px] font-semibold text-foreground mb-3">Identity Verifications</h3>
                    {user.verifications.map((item) => (
                      <div key={item.label} className="flex items-center gap-3 p-3 rounded-lg border border-border bg-background">
                        <CheckCircle2 size={16} className={item.done ? "text-primary" : "text-muted-foreground/30"} />
                        <span className={"flex-1 text-[14px] " + (item.done ? "text-foreground" : "text-muted-foreground")}>{item.label}</span>
                        <span className={"text-[12px] font-medium " + (item.done ? "text-primary" : "text-[#F59E0B]")}>
                          {item.done ? item.points : "Earn " + item.points}
                        </span>
                        {!item.done && (
                          <button className="text-[12px] px-2.5 py-1 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-colors">
                            Connect
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { title: "As Owner", rating: 4.9, reviews: 57 },
                    { title: "As Renter", rating: 4.7, reviews: 34 },
                  ].map((r) => (
                    <div key={r.title} className="rounded-xl p-5 border border-border bg-card">
                      <div className="text-[13px] text-muted-foreground mb-3">{r.title}</div>
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-[32px] font-bold text-primary">{r.rating}</span>
                        <Star size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                      </div>
                      <div className="text-[13px] text-muted-foreground mb-3">{r.reviews} reviews</div>
                      <div className="space-y-1.5">
                        {[5, 4, 3].map((stars) => {
                          const pct = stars === 5 ? 78 : stars === 4 ? 18 : 4;
                          return (
                            <div key={stars} className="flex items-center gap-2">
                              <span className="text-[12px] text-muted-foreground w-2">{stars}</span>
                              <div className="flex-1 h-1.5 rounded-full bg-secondary">
                                <div className="h-full rounded-full bg-primary" style={{ width: pct + "%" }} />
                              </div>
                              <span className="text-[12px] text-muted-foreground w-6">{pct}%</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl p-5 border border-border bg-card">
                  <div className="flex items-center gap-2 mb-4">
                    <AlertTriangle size={16} className="text-[#F59E0B]" />
                    <h3 className="text-[15px] font-semibold text-foreground">Dispute History</h3>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                    <CheckCircle2 size={20} className="text-primary" />
                    <div>
                      <div className="text-[14px] font-medium text-foreground">Zero disputes on record</div>
                      <div className="text-[13px] text-muted-foreground">Your 98.7% dispute-free rate earns you trust bonuses</div>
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