import { useNavigate } from "react-router";
import { Star, MapPin, Navigation, Shield } from "lucide-react";
import { useStore } from "../../data/store";

const FEATURED_CITIES = [
  { name: "New York", state: "NY", listings: 3200 },
  { name: "Los Angeles", state: "CA", listings: 2800 },
  { name: "Chicago", state: "IL", listings: 1900 },
  { name: "Austin", state: "TX", listings: 1400 },
  { name: "San Francisco", state: "CA", listings: 2100 },
  { name: "Miami", state: "FL", listings: 1600 },
  { name: "Denver", state: "CO", listings: 1100 },
  { name: "Seattle", state: "WA", listings: 1300 },
];

export function NearbyPage() {
  const navigate = useNavigate();
  const { listings } = useStore();

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-14">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-3">
            <Navigation size={18} className="text-primary" />
            <span className="text-[12px] uppercase tracking-[0.04em] font-semibold text-primary">Local Rentals</span>
          </div>
          <h1 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-foreground mb-2">Rentals near you</h1>
          <p className="text-muted-foreground max-w-lg">Browse items available in your city and surrounding areas. Enable location for personalised results.</p>
          <button className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-background text-sm font-medium text-foreground hover:bg-accent transition-colors">
            <Navigation size={15} className="text-primary" /> Use My Location
          </button>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14">
        {/* City grid */}
        <div className="mb-14">
          <h2 className="text-[1.1rem] font-bold text-foreground mb-6">Browse by city</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {FEATURED_CITIES.map((city) => (
              <button
                key={city.name}
                onClick={() => navigate("/explore?q=" + encodeURIComponent(city.name))}
                className="rounded-xl border border-border bg-card px-5 py-4 text-left hover:border-primary/30 hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-1 mb-1">
                  <MapPin size={13} className="text-primary" />
                  <span className="text-[13px] text-muted-foreground">{city.state}</span>
                </div>
                <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{city.name}</div>
                <div className="text-[12px] text-muted-foreground mt-0.5">{city.listings.toLocaleString()} listings</div>
              </button>
            ))}
          </div>
        </div>

        {/* Recently added */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[1.1rem] font-bold text-foreground">Recently added</h2>
            <button onClick={() => navigate("/explore")} className="text-sm text-primary hover:underline">View all</button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...listings].reverse().slice(0, 6).map((item) => (
              <div
                key={item.id}
                onClick={() => navigate("/item/" + item.id)}
                className="cursor-pointer rounded-xl border border-border bg-card overflow-hidden hover:shadow-md transition-all group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 left-3 text-[11px] px-2 py-0.5 rounded-md bg-black/55 text-white font-medium">{item.badge}</span>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-foreground mb-1 line-clamp-1">{item.title}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={12} className="text-muted-foreground" />
                    <span className="text-[12px] text-muted-foreground">{item.location}</span>
                    <span className="text-border">·</span>
                    <Shield size={12} className="text-primary" />
                    <span className="text-[12px] text-primary font-medium">{item.trustScore}</span>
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
        </div>
      </div>
    </div>
  );
}
