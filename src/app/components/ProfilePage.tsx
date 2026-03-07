import { useParams, useNavigate } from "react-router";
import { useStore } from "../../data/store";
import { Star, MapPin, Shield, Package, MessageSquare, Calendar } from "lucide-react";

export function ProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, user } = useStore();

  const isOwn = !id || id === "me";
  const displayName = isOwn ? `${user.firstName} ${user.lastName}` : `User ${id}`;
  const initials = isOwn ? `${user.firstName[0]}${user.lastName[0]}` : (id ?? "U").slice(0, 2).toUpperCase();
  const trustScore = isOwn ? user.trustScore : 88;

  const ownedListings = isOwn
    ? listings.filter((l) => l.ownedByUser)
    : listings.filter((l) => !l.ownedByUser).slice(0, 3);

  const reviews = listings.flatMap((l) => l.reviewsList).slice(0, 6);
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "N/A";

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8 py-12">
        {/* Profile header */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-2xl shrink-0">
              {initials}
            </div>
            <div className="flex-1">
              <h1 className="text-[1.4rem] font-bold text-foreground mb-1">{displayName}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                <span className="flex items-center gap-1"><Calendar size={13} /> Member since 2023</span>
                <span className="flex items-center gap-1"><MapPin size={13} /> Brooklyn, NY</span>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20">
                  <Shield size={14} className="text-primary" />
                  <span className="text-sm font-semibold text-primary">Trust Score {trustScore}</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="text-sm font-semibold text-foreground">{avgRating} avg rating</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border">
                  <Package size={14} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{ownedListings.length} listing{ownedListings.length !== 1 ? "s" : ""}</span>
                </div>
              </div>
            </div>
            {!isOwn && (
              <button onClick={() => navigate("/messages")} className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm font-medium text-foreground hover:bg-accent transition-colors shrink-0">
                <MessageSquare size={14} /> Message
              </button>
            )}
          </div>

          {isOwn && (
            <div className="mt-5 pt-5 border-t border-border">
              <div className="text-[12px] text-muted-foreground mb-2">Verifications</div>
              <div className="flex flex-wrap gap-2">
                {user.verifications.map((v) => (
                  <span key={v.label} className={`text-[12px] px-2.5 py-1 rounded-full border font-medium ${v.done ? "border-primary/30 text-primary bg-primary/5" : "border-border text-muted-foreground"}`}>
                    {v.done ? "✓" : "○"} {v.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8">
          {/* Listings */}
          <div>
            <h2 className="text-base font-bold text-foreground mb-4">Listings</h2>
            {ownedListings.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-border rounded-2xl text-muted-foreground text-sm">No active listings</div>
            ) : (
              <div className="space-y-3">
                {ownedListings.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => navigate("/item/" + item.id)}
                    className="flex gap-3 items-center bg-card border border-border rounded-xl p-3 cursor-pointer hover:shadow-sm transition-all"
                  >
                    <img src={item.image} alt={item.title} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-foreground line-clamp-1">{item.title}</div>
                      <div className="flex items-center gap-2 text-[12px] text-muted-foreground mt-0.5">
                        <MapPin size={10} /> {item.location}
                        <Star size={10} className="fill-amber-400 text-amber-400 ml-1" /> {item.rating || "New"}
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-primary shrink-0">${item.price}/day</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-base font-bold text-foreground mb-4">Reviews</h2>
            {reviews.length === 0 ? (
              <div className="text-muted-foreground text-sm text-center py-8">No reviews yet</div>
            ) : (
              <div className="space-y-3">
                {reviews.slice(0, 4).map((r, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center text-primary text-xs font-bold">
                        {r.name[0]}
                      </div>
                      <span className="text-sm font-medium text-foreground">{r.name}</span>
                      <div className="flex items-center gap-0.5 ml-auto">
                        {Array.from({length: 5}).map((_,si) => (
                          <Star key={si} size={10} className={si < r.rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-[12px] text-muted-foreground line-clamp-2">{r.text}</p>
                    <div className="text-[11px] text-muted-foreground mt-1">{r.time}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
