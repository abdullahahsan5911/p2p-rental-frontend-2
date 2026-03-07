import { useState } from "react";
import { useNavigate } from "react-router";
import { useStore } from "../../data/store";
import { Star, MapPin, Shield, Package, Calendar } from "lucide-react";

type BookingTab = "upcoming" | "active" | "completed" | "disputed";

export function MyBookingsPage() {
  const navigate = useNavigate();
  const { rentals } = useStore();
  const [tab, setTab] = useState<BookingTab>("upcoming");

  const filtered = rentals.filter((r) => r.status === tab);

  const STATUS_STYLES: Record<string, string> = {
    upcoming: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    active: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
    completed: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
    disputed: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[900px] mx-auto px-6 lg:px-8 py-12">
        <h1 className="text-[1.5rem] font-bold text-foreground mb-6">My bookings</h1>

        {/* Tabs */}
        <div className="flex gap-1 bg-accent rounded-xl p-1 mb-8 w-fit">
          {(["upcoming","active","completed","disputed"] as BookingTab[]).map((t) => {
            const count = rentals.filter((r) => r.status === t).length;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  tab === t ? "bg-card shadow text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {t} {count > 0 && <span className="ml-1 text-[11px] opacity-70">({count})</span>}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <Calendar size={44} className="mx-auto text-muted-foreground/30 mb-4" />
            <h2 className="text-base font-semibold text-foreground mb-1">No {tab} bookings</h2>
            <p className="text-sm text-muted-foreground mb-5">
              {tab === "upcoming" ? "Browse items to book your first rental." : `You have no ${tab} rentals.`}
            </p>
            {tab === "upcoming" && (
              <button onClick={() => navigate("/explore")} className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
                Explore listings
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((rental) => (
              <div key={rental.id} className="bg-card border border-border rounded-2xl p-5 flex gap-4 items-start">
                <img src={rental.image} alt={rental.item} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium text-foreground line-clamp-1">{rental.item}</h3>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold shrink-0 capitalize ${STATUS_STYLES[rental.status]}`}>
                      {rental.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[12px] text-muted-foreground">
                    <span className="flex items-center gap-1"><Shield size={11} className="text-primary" /> {rental.owner}</span>
                    <span className="flex items-center gap-1"><Calendar size={11} /> {rental.dates}</span>
                    <span className="font-medium text-foreground">${rental.total}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {rental.status === "upcoming" && (
                      <button className="text-[12px] px-3 py-1.5 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                        Cancel
                      </button>
                    )}
                    {rental.status === "completed" && (
                      <button className="text-[12px] px-3 py-1.5 border border-border text-foreground rounded-lg hover:bg-accent transition-colors flex items-center gap-1">
                        <Star size={11} /> Leave review
                      </button>
                    )}
                    <button onClick={() => navigate("/messages")} className="text-[12px] px-3 py-1.5 border border-border text-foreground rounded-lg hover:bg-accent transition-colors">
                      Message
                    </button>
                    <button onClick={() => navigate("/item/" + rental.listingId)} className="text-[12px] px-3 py-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center gap-1">
                      <Package size={11} /> View listing
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
