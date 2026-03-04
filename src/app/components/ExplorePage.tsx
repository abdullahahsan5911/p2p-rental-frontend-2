import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  Search, MapPin, SlidersHorizontal, Star, Shield, TrendingUp,
  Camera, Bike, Package, Wrench, Waves, Zap, X, ChevronDown, Grid3X3, List, Map
} from "lucide-react";
import { motion } from "motion/react";

const ALL_ITEMS = [
  {
    id: 1, title: "Sony FX3 Cinema Camera Kit", category: "Photography", price: 85, rating: 4.97,
    reviews: 132, location: "Brooklyn, NY", trustScore: 96, badge: "Top Owner", demand: "high",
    image: "https://images.unsplash.com/photo-1704467324293-0164f7a87187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjYW1lcmElMjBlcXVpcG1lbnQlMjByZW50YWx8ZW58MXx8fHwxNzcyNTYzMTY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Excellent", owner: "Marcus R."
  },
  {
    id: 2, title: "Trek Marlin 7 Mountain Bike", category: "Sports", price: 32, rating: 4.91,
    reviews: 87, location: "Denver, CO", trustScore: 91, badge: "Verified", demand: "medium",
    image: "https://images.unsplash.com/photo-1578064873281-3734b7f9134d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc3MjU2MzE2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Good", owner: "Priya S."
  },
  {
    id: 3, title: "4-Person Camping Bundle", category: "Outdoors", price: 48, rating: 4.88,
    reviews: 64, location: "Portland, OR", trustScore: 88, badge: "Eco Pick", demand: "high",
    image: "https://images.unsplash.com/photo-1627820988643-8077d82eed7d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwdGVudCUyMG91dGRvb3IlMjBnZWFyfGVufDF8fHx8MTc3MjUzMzcyOXww&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Excellent", owner: "Chen W."
  },
  {
    id: 4, title: "DJI Mavic 3 Pro Drone", category: "Tech", price: 120, rating: 4.99,
    reviews: 41, location: "Austin, TX", trustScore: 99, badge: "Top Owner", demand: "very-high",
    image: "https://images.unsplash.com/photo-1770411034013-e6cb865ed21a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcm9uZSUyMHF1YWRjb3B0ZXIlMjBhZXJpYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzI1NjMxNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Excellent", owner: "Jordan T."
  },
  {
    id: 5, title: "Longboard Surfboard 9'2\"", category: "Water Sports", price: 38, rating: 4.85,
    reviews: 93, location: "Santa Cruz, CA", trustScore: 87, badge: "Verified", demand: "medium",
    image: "https://images.unsplash.com/photo-1563179705-035836e831bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJmYm9hcmQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc3MjU2MzE2OHww&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Good", owner: "Sofia M."
  },
  {
    id: 6, title: "DeWalt Power Tool Set (12pc)", category: "Tools", price: 55, rating: 4.93,
    reviews: 178, location: "Chicago, IL", trustScore: 94, badge: "Top Renter", demand: "low",
    image: "https://images.unsplash.com/photo-1770763233593-74dfd0da7bf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3dlciUyMHRvb2xzJTIwZHJpbGwlMjB3b3Jrc2hvcHxlbnwxfHx8fDE3NzI1NjMxNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Good", owner: "Derek O."
  },
  {
    id: 7, title: "E-Scooter — Xiaomi Pro 3", category: "Tech", price: 28, rating: 4.82,
    reviews: 56, location: "San Francisco, CA", trustScore: 85, badge: "Verified", demand: "high",
    image: "https://images.unsplash.com/photo-1721734381621-1adb7da480e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHNjb290ZXIlMjBjaXR5JTIwc3RyZWV0fGVufDF8fHx8MTc3MjU2MzE2OXww&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Very Good", owner: "Lena K."
  },
  {
    id: 8, title: "Ocean Kayak Sit-on-Top", category: "Water Sports", price: 45, rating: 4.78,
    reviews: 34, location: "Miami, FL", trustScore: 82, badge: "Eco Pick", demand: "medium",
    image: "https://images.unsplash.com/photo-1604520324501-f3349206be5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYXlhayUyMGNhbm9lJTIwbGFrZSUyMHdhdGVyJTIwc3BvcnR8ZW58MXx8fHwxNzcyNTYzMTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Good", owner: "Ivan M."
  },
  {
    id: 9, title: "Meta Quest 3 VR Headset", category: "Tech", price: 65, rating: 4.95,
    reviews: 29, location: "Seattle, WA", trustScore: 97, badge: "Top Owner", demand: "very-high",
    image: "https://images.unsplash.com/photo-1658555012297-edb48f0c2d4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjBWUiUyMGdhbWluZ3xlbnwxfHx8fDE3NzI1NjMxNzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    condition: "Like New", owner: "Ayo F."
  },
];

const CATEGORIES = ["All", "Photography", "Sports", "Outdoors", "Tech", "Tools", "Water Sports"];

function TrustRing({ score, size = 44 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#00C9A7" : score >= 75 ? "#F59E0B" : "#FF5757";
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={3.5} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={3.5}
          strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <span className="text-xs relative z-10" style={{ color, fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 10 }}>{score}</span>
    </div>
  );
}

function DemandPill({ level }: { level: string }) {
  const cfg: Record<string, { label: string; color: string; bg: string }> = {
    "very-high": { label: "🔥 Surge", bg: "rgba(255,87,87,0.12)", color: "#FF5757" },
    "high": { label: "📈 Hot", bg: "rgba(245,158,11,0.12)", color: "#F59E0B" },
    "medium": { label: "↗ Trending", bg: "rgba(0,201,167,0.12)", color: "#00C9A7" },
    "low": { label: "✓ Open", bg: "rgba(99,102,241,0.12)", color: "#818CF8" },
  };
  const c = cfg[level] || cfg.low;
  return (
    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.color, fontFamily: "'Space Mono', monospace" }}>
      {c.label}
    </span>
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

  const filtered = ALL_ITEMS.filter((item) => {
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
      <div className="border-b border-border py-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-foreground mb-2" style={{ letterSpacing: "-0.02em" }}>Discover & Rent</h1>
            <p className="text-muted-foreground text-lg">Find trusted gear from people in your city</p>
          </div>
          {/* Search Row */}
          <div className="flex gap-3 mb-4">
            <div className="flex items-center gap-3 flex-1 px-4 py-3 rounded-xl border border-border bg-card shadow-sm max-w-lg">
              <Search size={17} className="text-muted-foreground shrink-0" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items, categories..."
                className="bg-transparent border-none outline-none text-foreground placeholder-muted-foreground flex-1 text-sm"
              />
              {query && (
                <button onClick={() => setQuery("")}><X size={15} className="text-muted-foreground hover:text-foreground" /></button>
              )}
            </div>

            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all shadow-sm ${filtersOpen ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-foreground hover:bg-accent"}`}
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
            </button>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none px-4 py-3 pr-8 rounded-xl border border-border bg-card text-sm text-foreground outline-none cursor-pointer shadow-sm"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="trust">Trust Score</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>

            {/* View toggle */}
            <div className="flex rounded-xl border border-border overflow-hidden bg-card shadow-sm">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-3 transition-all ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              ><Grid3X3 size={16} /></button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-3 py-3 transition-all ${viewMode === "list" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
              ><List size={16} /></button>
              <button
                onClick={() => navigate("/map")}
                className="px-3 py-3 text-muted-foreground hover:text-foreground transition-all border-l border-border"
                title="Map View"
              ><Map size={16} /></button>
            </div>
          </div>

          {/* Expanded Filters */}
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mb-4 p-6 rounded-xl border border-border bg-card shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              {/* Price Range */}
              <div>
                <label className="text-xs text-muted-foreground mb-2 block font-semibold" style={{ fontFamily: "'Space Mono', monospace" }}>
                  PRICE RANGE: ${priceRange[0]} – ${priceRange[1]}/day
                </label>
                <input
                  type="range" min={0} max={200} step={5}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-full accent-primary"
                />
              </div>
              {/* Min Trust Score */}
              <div>
                <label className="text-xs text-muted-foreground mb-2 block font-semibold" style={{ fontFamily: "'Space Mono', monospace" }}>
                  MIN TRUST SCORE: {minTrust}+
                </label>
                <input
                  type="range" min={0} max={100} step={5}
                  value={minTrust}
                  onChange={(e) => setMinTrust(+e.target.value)}
                  className="w-full accent-primary"
                />
              </div>
              {/* Condition */}
              <div>
                <label className="text-xs text-muted-foreground mb-2 block font-semibold" style={{ fontFamily: "'Space Mono', monospace" }}>CONDITION</label>
                <div className="flex flex-wrap gap-2">
                  {["Any", "Like New", "Excellent", "Good"].map((c) => (
                    <button key={c} className="text-xs px-3 py-1.5 rounded-lg border border-border bg-secondary text-foreground hover:bg-accent transition-all">
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  selectedCat === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent border border-border"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-muted-foreground">
            <span className="text-foreground font-semibold text-lg">{filtered.length}</span> items found
            {selectedCat !== "All" && <span> in <span className="text-foreground font-medium">{selectedCat}</span></span>}
          </p>
          <div className="flex items-center gap-2">
            <TrendingUp size={14} className="text-primary" />
            <span className="text-xs text-muted-foreground">Live pricing updates every 15 min</span>
          </div>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/item/${item.id}`)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-card hover:border-primary/50 hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute top-3 right-3 rounded-full p-0.5 bg-background/80 backdrop-blur-sm">
                    <TrustRing score={item.trustScore} size={38} />
                  </div>
                  <div className="absolute bottom-3 left-3"><DemandPill level={item.demand} /></div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin size={14} className="text-muted-foreground/70" />
                    <span className="text-sm text-muted-foreground">{item.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-foreground font-bold text-lg" style={{ fontFamily: "'Space Mono', monospace" }}>${item.price}</span>
                      <span className="text-muted-foreground text-sm"> /day</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={13} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-foreground font-semibold">{item.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => navigate(`/item/${item.id}`)}
                className="group cursor-pointer flex gap-4 rounded-2xl p-5 border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                    <div className="shrink-0"><DemandPill level={item.demand} /></div>
                  </div>
                  <div className="flex items-center gap-2 mt-2 mb-3">
                    <MapPin size={14} className="text-muted-foreground/70" />
                    <span className="text-sm text-muted-foreground">{item.location}</span>
                    <span className="text-border">·</span>
                    <span className="text-sm text-muted-foreground">{item.category}</span>
                    <span className="text-border">·</span>
                    <span className="text-sm text-muted-foreground">{item.condition}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-foreground font-semibold">{item.rating}</span>
                      <span className="text-sm text-muted-foreground">({item.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Shield size={14} className="text-primary" />
                      <span className="text-sm text-primary font-medium">Trust {item.trustScore}</span>
                    </div>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-2xl font-bold text-foreground" style={{ fontFamily: "'Space Mono', monospace" }}>${item.price}</div>
                  <div className="text-sm text-muted-foreground">/day</div>
                  <button className="mt-4 px-4 py-2 rounded-lg text-sm bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all">
                    Book
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-foreground mb-2">No items found</h3>
            <p className="text-muted-foreground text-sm mb-6">Try adjusting your filters or search term</p>
            <button onClick={() => { setQuery(""); setSelectedCat("All"); setMinTrust(0); }}
              className="px-6 py-3 rounded-xl border border-border bg-card text-sm text-foreground hover:bg-accent transition-all font-medium">
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}