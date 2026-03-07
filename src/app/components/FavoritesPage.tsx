import { useNavigate } from "react-router";
import { useStore } from "../../data/store";
import { toggleFavorite } from "../../data/store";
import { Heart, MapPin, Star, Shield } from "lucide-react";

export function FavoritesPage() {
  const navigate = useNavigate();
  const { listings, favorites } = useStore();
  const favListings = listings.filter((l) => favorites.includes(l.id));

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-[1.6rem] font-bold text-foreground mb-1">Saved items</h1>
          <p className="text-muted-foreground text-sm">{favListings.length} saved listing{favListings.length !== 1 ? "s" : ""}</p>
        </div>

        {favListings.length === 0 ? (
          <div className="text-center py-24">
            <Heart size={48} className="mx-auto text-muted-foreground/30 mb-4" />
            <h2 className="text-lg font-semibold text-foreground mb-2">No saved items yet</h2>
            <p className="text-muted-foreground text-sm mb-6">Tap the heart icon on any listing to save it here.</p>
            <button onClick={() => navigate("/explore")} className="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
              Browse listings
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favListings.map((item) => (
              <div key={item.id} className="relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-md transition-all group">
                <div className="relative h-44 cursor-pointer" onClick={() => navigate("/item/" + item.id)}>
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 left-3 text-[11px] px-2 py-0.5 rounded-md bg-black/55 text-white font-medium">{item.badge}</span>
                </div>
                <button
                  onClick={() => toggleFavorite(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-white transition-colors"
                >
                  <Heart size={14} className="fill-red-500 text-red-500" />
                </button>
                <div className="p-4 cursor-pointer" onClick={() => navigate("/item/" + item.id)}>
                  <h3 className="font-medium text-foreground mb-1 line-clamp-1">{item.title}</h3>
                  <div className="flex items-center gap-1 text-[12px] text-muted-foreground mb-2">
                    <MapPin size={11} /> {item.location}
                    <span className="text-border ml-1">·</span>
                    <Shield size={11} className="text-primary ml-1" />
                    <span className="text-primary font-medium">{item.trustScore}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
                      <span className="text-sm font-medium text-foreground">{item.rating || "New"}</span>
                    </div>
                    <span className="text-[15px] font-semibold text-primary">${item.price}/day</span>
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
