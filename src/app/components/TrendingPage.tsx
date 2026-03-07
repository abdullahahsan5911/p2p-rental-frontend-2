import { useNavigate } from "react-router";
import { Star, MapPin, TrendingUp, ArrowRight, Flame } from "lucide-react";
import { useStore } from "../../data/store";

export function TrendingPage() {
  const navigate = useNavigate();
  const { listings } = useStore();

  const trending = [...listings].sort((a, b) => b.rating - a.rating);
  const topPick = trending[0];
  const rest = trending.slice(1);

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-14">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3">
            <Flame size={20} className="text-orange-500" />
            <span className="text-[12px] uppercase tracking-[0.04em] font-semibold text-orange-500">Trending Now</span>
          </div>
          <h1 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-foreground mb-2">Most popular this week</h1>
          <p className="text-muted-foreground">Sorted by ratings, reviews, and recent booking activity.</p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14">
        {/* Hero listing */}
        {topPick && (
          <div
            onClick={() => navigate("/item/" + topPick.id)}
            className="cursor-pointer rounded-2xl overflow-hidden border border-border bg-card mb-10 grid md:grid-cols-[1fr_1.5fr] hover:shadow-lg transition-all"
          >
            <div className="relative h-64 md:h-auto">
              <img src={topPick.image} alt={topPick.title} className="w-full h-full object-cover" />
              <span className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-semibold">
                <TrendingUp size={12} /> #1 Trending
              </span>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground mb-3 self-start">{topPick.category}</span>
              <h2 className="text-[1.5rem] font-bold text-foreground mb-3">{topPick.title}</h2>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  <Star size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="font-semibold text-foreground">{topPick.rating}</span>
                  <span className="text-muted-foreground text-sm">({topPick.reviews} reviews)</span>
                </div>
                <span className="text-border">·</span>
                <div className="flex items-center gap-1">
                  <MapPin size={13} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{topPick.location}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">{topPick.description}</p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-primary">${topPick.price}</span>
                  <span className="text-muted-foreground text-sm"> / day</span>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors">
                  View Listing <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Trending grid */}
        <h2 className="text-[1.1rem] font-bold text-foreground mb-6">More trending rentals</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => navigate("/item/" + item.id)}
              className="cursor-pointer rounded-xl border border-border bg-card overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute top-3 left-3 w-7 h-7 rounded-full bg-black/60 text-white text-xs font-bold flex items-center justify-center">
                  #{idx + 2}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-foreground mb-1 line-clamp-1">{item.title}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin size={12} className="text-muted-foreground" />
                  <span className="text-[12px] text-muted-foreground">{item.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
                    <span className="text-sm font-medium text-foreground">{item.rating}</span>
                    <span className="text-[12px] text-muted-foreground">({item.reviews})</span>
                  </div>
                  <span className="text-[15px] font-semibold text-primary">${item.price}/day</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
