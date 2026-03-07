import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useStore } from "../../data/store";
import type { Listing } from "../../data/types";
import {
  Search, MapPin, SlidersHorizontal, Star, Shield,
  Camera, Bike, Package, Wrench, Waves, Zap, X, ChevronDown, Grid3X3, List, Map,
  Heart
} from "lucide-react";

const CATEGORIES = ["All", "Photography", "Sports", "Outdoors", "Tech", "Tools", "Water Sports", "Vehicles", "Home & Garden", "Music & Audio", "Kids & Baby", "Pet Gear", "Fitness"];

function GridCard({ item }: { item: Listing }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  return (
    <div
      onClick={() => navigate("/item/" + item.id)}
      className="group cursor-pointer rounded-xl overflow-hidden border border-border bg-card transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.09)] hover:scale-[1.015] will-change-transform"
    >
      <div className="relative overflow-hidden" style={{ paddingTop: "62%" }}>
        <img src={item.image} alt={item.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <button
          onClick={(e) => { e.stopPropagation(); setLiked((v) => !v); }}
          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart size={15} className={liked ? "fill-red-500 text-red-500" : "text-[#6B7280]"} />
        </button>
        <span className="absolute top-3 left-3 text-[11px] px-2 py-0.5 rounded-md bg-black/55 text-white font-medium">{item.badge}</span>
      </div>
      <div className="p-4">
        <h3 className="text-[15px] font-medium text-foreground leading-snug mb-1 line-clamp-2">{item.title}</h3>
        <div className="flex items-center gap-1 mb-1.5">
          <MapPin size={13} className="text-muted-foreground shrink-0" />
          <span className="text-[13px] text-muted-foreground">{item.location}</span>
        </div>
        <div className="flex items-center gap-1 mb-3">
          <Star size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
          <span className="text-[13px] font-medium text-foreground">{item.rating}</span>
          <span className="text-[13px] text-muted-foreground">({item.reviews})</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[18px] font-semibold text-primary">${item.price}</span>
            <span className="text-[13px] text-muted-foreground"> / day</span>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); navigate("/item/" + item.id); }}
            className="hidden group-hover:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-white text-[13px] font-medium hover:bg-[#059669] transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

function ListRow({ item }: { item: Listing }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/item/" + item.id)}
      className="group cursor-pointer flex gap-4 rounded-xl p-4 border border-border bg-card hover:shadow-md transition-all"
    >
      <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-[15px] font-medium text-foreground mb-1 group-hover:text-primary transition-colors">{item.title}</h3>
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={13} className="text-muted-foreground" />
          <span className="text-[13px] text-muted-foreground">{item.location}</span>
          <span className="text-border">·</span>
          <span className="text-[13px] text-muted-foreground">{item.category}</span>
          <span className="text-border">·</span>
          <span className="text-[13px] text-muted-foreground">{item.ownerInfo.name}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star size={12} className="fill-[#F59E0B] text-[#F59E0B]" />
            <span className="text-[13px] font-medium text-foreground">{item.rating}</span>
            <span className="text-[13px] text-muted-foreground">({item.reviews})</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield size={13} className="text-primary" />
            <span className="text-[13px] text-primary font-medium">Trust {item.trustScore}</span>
          </div>
        </div>
      </div>
      <div className="shrink-0 text-right flex flex-col items-end justify-between">
        <div>
          <div className="text-[18px] font-semibold text-primary">${item.price}</div>
          <div className="text-[13px] text-muted-foreground">/day</div>
        </div>
        <button className="px-4 py-1.5 rounded-lg text-sm bg-primary text-white font-medium hover:bg-[#059669] transition-colors">
          Book
        </button>
      </div>
    </div>
  );
}

export function ExplorePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [selectedCat, setSelectedCat] = useState(searchParams.get("cat") || "All");
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [minTrust, setMinTrust] = useState(0);
  const [sortBy, setSortBy] = useState("recommended");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { listings } = useStore();

  const filtered = listings.filter((item) => {
    const matchesQuery = !query || item.title.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase());
    const matchesCat = selectedCat === "All" || item.category === selectedCat;
    const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
    const matchesTrust = item.trustScore >= minTrust;
    return matchesQuery && matchesCat && matchesPrice && matchesTrust;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "trust") return b.trustScore - a.trustScore;
    return 0;
  });

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Search Header */}
      <div className="border-b border-border py-8 bg-card">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="text-[28px] font-semibold text-foreground mb-1">Discover & Rent</h1>
            <p className="text-[14px] text-muted-foreground">Find trusted gear from people in your city</p>
          </div>

          <div className="flex gap-3 mb-4 flex-wrap">
            <div className="flex items-center gap-3 flex-1 min-w-[200px] px-4 py-2.5 rounded-lg border border-border bg-background">
              <Search size={16} className="text-muted-foreground shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items, categories..."
                className="bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground flex-1 text-sm"
              />
              {query && (
                <button onClick={() => setQuery("")}>
                  <X size={14} className="text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${filtersOpen ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-foreground hover:bg-accent"}`}
            >
              <SlidersHorizontal size={15} />
              <span>Filters</span>
            </button>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2.5 rounded-lg border border-border bg-background text-sm text-foreground outline-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="trust">Trust Score</option>
              </select>
              <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>

            <div className="flex rounded-lg border border-border overflow-hidden bg-background">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-2.5 transition-colors ${viewMode === "grid" ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"}`}
              ><Grid3X3 size={15} /></button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-2.5 transition-colors ${viewMode === "list" ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"}`}
              ><List size={15} /></button>
              <button
                onClick={() => navigate("/map")}
                className="px-3 py-2.5 text-muted-foreground hover:text-foreground transition-colors border-l border-border"
                aria-label="Map View"
              ><Map size={15} /></button>
            </div>
          </div>

          {filtersOpen && (
            <div className="mb-4 p-6 rounded-xl border border-border bg-background grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="text-[12px] font-medium text-muted-foreground uppercase tracking-[0.04em] mb-2 block">
                  Price Range: ${priceRange[0]} – ${priceRange[1]}/day
                </label>
                <input
                  type="range" min={0} max={200} step={5}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-full accent-primary"
                />
              </div>
              <div>
                <label className="text-[12px] font-medium text-muted-foreground uppercase tracking-[0.04em] mb-2 block">
                  Min Trust Score: {minTrust}+
                </label>
                <input
                  type="range" min={0} max={100} step={5}
                  value={minTrust}
                  onChange={(e) => setMinTrust(+e.target.value)}
                  className="w-full accent-primary"
                />
              </div>
              <div>
                <label className="text-[12px] font-medium text-muted-foreground uppercase tracking-[0.04em] mb-2 block">Condition</label>
                <div className="flex flex-wrap gap-2">
                  {["Any", "Like New", "Excellent", "Good"].map((c) => (
                    <button key={c} className="text-[13px] px-3 py-1.5 rounded-lg border border-border bg-secondary text-foreground hover:bg-accent transition-all">
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${selectedCat === cat ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground hover:bg-accent border border-border"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground font-semibold text-base">{filtered.length}</span> items found
            {selectedCat !== "All" && <span> in <span className="text-foreground font-medium">{selectedCat}</span></span>}
          </p>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item) => <GridCard key={item.id} item={item} />)}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => <ListRow key={item.id} item={item} />)}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold text-foreground mb-2">No items found</h3>
            <p className="text-muted-foreground text-sm mb-6">Try adjusting your filters or search term</p>
            <button
              onClick={() => { setQuery(""); setSelectedCat("All"); setMinTrust(0); }}
              className="px-6 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground hover:bg-accent transition-all font-medium"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
