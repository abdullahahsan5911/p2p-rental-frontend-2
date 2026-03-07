import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { useStore } from "../../data/store";
import type { Listing } from "../../data/types";
import staticContent from "../../data/staticContent.json";
import {
  Search, MapPin, Star, Shield, Lock, Headphones, Heart,
  ArrowRight, Camera, Bike, Package, Wrench, Waves, Zap,
  CheckCircle, Plus, TrendingUp, DollarSign, Mail, Navigation, ChevronDown, ChevronLeft, ChevronRight, type LucideIcon,
  MoveLeft, MoveRight,
  Car, Home, Music, Baby, PawPrint, Dumbbell,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "./ui/carousel";


const ICON_MAP: Record<string, LucideIcon> = {
  Camera, Bike, Package, Zap, Wrench, Waves, Shield, Lock, Headphones, CheckCircle,
  Car, Home, Music, Baby, PawPrint, Dumbbell,
};

const CATEGORIES = staticContent.categories.map((c) => ({ ...c, icon: ICON_MAP[c.icon] }));
const TRUST_FEATURES = staticContent.trustFeatures.map((f) => ({ ...f, icon: ICON_MAP[f.icon] }));
const HOW_IT_WORKS = staticContent.howItWorks;

const BRANDS = [
  { name: "TechCrunch",      cls: "text-[21px] font-extrabold tracking-tight" },
  { name: "Forbes",          cls: "text-[20px] font-black italic" },
  { name: "WIRED",           cls: "text-[18px] font-black tracking-[0.14em]" },
  { name: "Fast Company",    cls: "text-[15px] font-bold tracking-wide" },
  { name: "The Verge",       cls: "text-[18px] font-bold" },
  { name: "Inc.",            cls: "text-[24px] font-black" },
  { name: "CNBC",            cls: "text-[19px] font-black tracking-widest" },
  { name: "Bloomberg",       cls: "text-[17px] font-bold tracking-tight" },
  { name: "TIME",            cls: "text-[22px] font-black tracking-widest" },
  { name: "Business Insider",cls: "text-[14px] font-semibold tracking-wide uppercase" },
];

// --- Sub-components ---

function SkeletonCard() {
  return (
    <div className="rounded-xl overflow-hidden border border-border bg-card animate-pulse">
      <div className="h-48 bg-secondary" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-secondary rounded-md w-3/4" />
        <div className="h-3 bg-secondary rounded-md w-1/2" />
        <div className="flex justify-between mt-2">
          <div className="h-3 bg-secondary rounded-md w-1/3" />
          <div className="h-3 bg-secondary rounded-md w-1/4" />
        </div>
        <div className="h-5 bg-secondary rounded-md w-1/3 mt-1" />
      </div>
    </div>
  );
}

function ListingCard({ item }: { item: Listing }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);

  return (
    <div
      onClick={() => navigate("/item/" + item.id)}
      className="group cursor-pointer rounded-tl-2xl mb-4 rounded-br-2xl overflow-hidden border border-gray-300 bg-card 
      transition-all duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.09)] 
      hover:scale-[1.015] will-change-transform"
    >
      <div className="relative overflow-hidden" style={{ paddingTop: "62%" }}>
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover 
          transition-transform duration-300 group-hover:scale-105"
        />
        <button
          onClick={(e) => { e.stopPropagation(); setLiked((v) => !v); }}
          aria-label={liked ? "Remove from favorites" : "Add to favorites"}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white 
          flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart size={15} className={liked ? "fill-red-500 text-red-500" : "text-[#6B7280]"} />
        </button>
        <span className="absolute top-3 left-3 text-[11px] px-2 py-0.5 rounded-md
         bg-black/55 text-white font-medium">
          {item.badge}
        </span>
        {/* Rating overlay — bottom-left of image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/55 rounded-md px-2 py-0.5">
          <Star size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
          <span className="text-[12px] font-semibold text-white">{item.rating}</span>
          <span className="text-[11px] text-white/70">({item.reviews})</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-[15px] font-medium text-foreground leading-snug mb-2 line-clamp-2">{item.title}</h3>
        {/* Location + rating side by side */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 min-w-0">
            <MapPin size={12} className="text-muted-foreground shrink-0" />
            <span className="text-[12px] text-muted-foreground truncate">{item.location}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <Star size={11} className="fill-[#F59E0B] text-[#F59E0B]" />
            <span className="text-[12px] font-medium text-foreground">{item.rating}</span>
            <span className="text-[12px] text-muted-foreground">({item.reviews})</span>
          </div>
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

// --- Main Page ---

export function LandingPage() {
  const navigate = useNavigate();
  const { listings } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [locating, setLocating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const carouselApiRef = useRef<any>(null);

  const handleUseLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );
          const data = await res.json();
          const city =
            data.address?.city ||
            data.address?.town ||
            data.address?.village ||
            data.address?.county ||
            "";
          const state = data.address?.state || "";
          setSearchLocation(city && state ? `${city}, ${state}` : city || state || "");
        } catch {
          // silently ignore reverse-geocode failures
        } finally {
          setLocating(false);
        }
      },
      () => setLocating(false),
      { timeout: 8000 }
    );
  };

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let advanced = false;
    const onScroll = () => {
      if (!advanced) {
        carouselApiRef.current?.scrollNext();
        advanced = true;
      }
      setIsScrolling(true);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setIsScrolling(false);
        advanced = false;
      }, 200);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(timer); };
  }, []);

  const handleSearch = () => {
    navigate(
      "/explore?q=" + encodeURIComponent(searchQuery) +
      "&loc=" + encodeURIComponent(searchLocation) +
      (searchCategory ? "&cat=" + encodeURIComponent(searchCategory) : "")
    );
  };

  return (
    <div className="bg-background text-foreground">

      {/* Hero */}
      <section className="relative min-h-[620px] flex items-center">
        {/* Background image + gradient overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1920&q=80"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/58 to-black/80" />
        </div>

        {/* Content overlaid on image */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-8 w-full text-center py-24 pt-28">

          {/* Heading */}
          <h1
            className="text-white font-bold mb-4 leading-tight drop-shadow-lg"
            style={{ fontSize: "clamp(30px, 5vw, 56px)" }}
          >
            Rent anything nearby.{" "}
            <span className="text-emerald-400">From real people.</span>
          </h1>
          <p className="text-white/80 text-[16px] mb-8 max-w-xl mx-auto leading-relaxed">
            Discover thousands of items to rent near you — cameras, bikes, tools, gear, and more.
          </p>

          {/* Search bar on image */}
          <div className="relative max-w-3xl mx-auto mb-6">
            <div className="flex flex-col sm:flex-row bg-white rounded-2xl shadow-2xl border border-white/20">
              {/* Keyword */}
              <div className="flex items-center gap-2.5 flex-1 px-4 py-3.5 border-b border-gray-100 sm:border-b-0 sm:border-r sm:border-gray-200 rounded-t-2xl sm:rounded-none sm:rounded-tl-2xl sm:rounded-bl-2xl">
                <Search size={16} className="text-gray-400 shrink-0" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="What are you looking for?"
                  className="bg-transparent outline-none text-gray-800 placeholder:text-gray-400 flex-1 text-sm min-w-0"
                />
              </div>
              {/* Category */}
              <div className="relative border-b border-gray-100 sm:border-b-0 sm:border-r sm:border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowCategoryDropdown((v) => !v)}
                  onBlur={() => setTimeout(() => setShowCategoryDropdown(false), 150)}
                  className="flex items-center gap-2 px-4 py-3.5 w-full sm:w-[160px] text-left"
                >
                  <Package size={15} className="text-gray-400 shrink-0" />
                  <span className="flex-1 text-sm text-gray-800 truncate">
                    {searchCategory || "All categories"}
                  </span>
                  <ChevronDown
                    size={13}
                    className={`text-gray-400 shrink-0 transition-transform duration-200 ${showCategoryDropdown ? "rotate-180" : ""}`}
                  />
                </button>
                {showCategoryDropdown && (
                  <div className="absolute left-0 top-[calc(100%+4px)] w-52 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden py-1">
                    {[{ label: "All categories", value: "" }, ...CATEGORIES.map(({ label }) => ({ label, value: label }))].map(({ label, value }) => (
                      <button
                        key={label}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setSearchCategory(value);
                          setShowCategoryDropdown(false);
                        }}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left transition-colors hover:bg-gray-50 ${
                          (searchCategory === value || (!searchCategory && value === ""))
                            ? "text-primary font-medium bg-primary/5"
                            : "text-gray-700"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* Location */}
              <div className="flex items-center gap-2 flex-1 px-4 py-3.5">
                <MapPin size={16} className="text-gray-400 shrink-0" />
                <input
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  onFocus={() => setShowLocationDropdown(true)}
                  onBlur={() => setShowLocationDropdown(false)}
                  placeholder="City or zip code"
                  className="bg-transparent outline-none text-gray-800 placeholder:text-gray-400 flex-1 text-sm min-w-0"
                />
                {locating && (
                  <span className="w-4 h-4 border-2 border-gray-300 border-t-primary rounded-full animate-spin block shrink-0" />
                )}
              </div>
              {/* Submit */}
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-white text-sm font-semibold hover:bg-[#059669] transition-colors rounded-b-2xl sm:rounded-none sm:rounded-tr-2xl sm:rounded-br-2xl"
              >
                <Search size={15} />
                <span>Search</span>
              </button>
            </div>

            {/* Location dropdown */}
            {showLocationDropdown && (
              <div className="absolute left-0 right-0 top-[calc(100%+6px)] bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault(); // prevent blur from closing before click
                    setShowLocationDropdown(false);
                    handleUseLocation();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Navigation size={15} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800">Use current location</div>
                    <div className="text-xs text-gray-400 mt-0.5">Detect my location automatically</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Trust pills */}
          <div className="flex items-center justify-center gap-4 flex-wrap text-[13px] text-white/75">
            <span className="text-white/30 select-none">·</span>
            <span className="flex items-center gap-1.5">
              <Lock size={14} className="text-emerald-400" />
              Secure payments
            </span>
            <span className="text-white/30 select-none">·</span>
            <span className="flex items-center gap-1.5">
              <Search size={14} className="text-emerald-400" />
              Free to browse
            </span>
          </div>
        </div>
      </section>

      {/* Brand marquee */}
      <style>{`
        @keyframes marquee-ltr { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }
        .marquee-ltr { animation: marquee-ltr 20s linear infinite; }
        .marquee-ltr:hover { animation-play-state: paused; }
      `}</style>
      <section className="py-8 border-b border-border bg-card overflow-hidden select-none">
        <p className="text-center text-[11px] uppercase tracking-[0.1em] font-medium text-muted-foreground mb-6">As featured in</p>
        <div className="overflow-hidden">
          <div
            className="flex items-center gap-16 w-max marquee-ltr"
            style={{ animationPlayState: isScrolling ? "running" : "paused" }}
          >
            {[...BRANDS, ...BRANDS].map(({ name, cls }, i) => (
              <span key={i} className={`${cls} text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors duration-200 cursor-default`}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Trust stats band */}
      <section className="border-y border-border bg-card">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "98.7%", label: "Dispute-free rentals" },
              { value: "4.94", label: "Avg owner rating" },
              { value: "< 3 hrs", label: "Avg response time" },
              { value: "$0", label: "Hidden fees" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-16 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[12px] uppercase tracking-[0.04em] font-medium text-muted-foreground mb-1">Handpicked for you</p>
            <h2 className="text-[28px] font-semibold text-foreground">Featured right now</h2>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="hidden md:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-[#059669] transition-colors"
          >
            View all <ArrowRight size={15} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : (
          <Carousel
            opts={{ align: "start", loop: true }}
            setApi={(api) => { carouselApiRef.current = api; }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {listings.map((item) => (
                <CarouselItem key={item.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4">
                  <ListingCard item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-end gap-3 mt-8">
              <button
                onClick={() => carouselApiRef.current?.scrollPrev()}
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent hover:border-primary/40 transition-colors"
                aria-label="Previous"
              >
                <MoveLeft size={18} className="text-foreground" />
              </button>
              <button
                onClick={() => carouselApiRef.current?.scrollNext()}
                className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-accent hover:border-primary/40 transition-colors"
                aria-label="Next"
              >
                <MoveRight size={18} className="text-foreground" />
              </button>
            </div>
          </Carousel>
        )}

        <div className="text-center mt-8 md:hidden">
          <button
            onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            View all listings <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Category Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-[28px] font-semibold text-foreground">Browse by Category</h2>
            <button
              onClick={() => navigate("/categories")}
              className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:text-[#059669] transition-colors"
            >
              View All →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {CATEGORIES.map(({ icon: Icon, label, count }) => (
              <button
                key={label}
                onClick={() => navigate("/categories?cat=" + encodeURIComponent(label))}
                className="group flex flex-col items-center gap-3 p-5 rounded-xl border border-border bg-background hover:border-[#D1D5DB] hover:shadow-md transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-[#E5E7EB] dark:group-hover:bg-accent transition-colors">
                  <Icon size={20} className="text-muted-foreground" />
                </div>
                <div className="text-center">
                  <div className="text-[14px] font-medium text-foreground">{label}</div>
                  <div className="text-[12px] text-muted-foreground mt-0.5">{count} items</div>
                </div>
              </button>
            ))}
            <button
              onClick={() => navigate("/categories")}
              className="flex flex-col items-center gap-3 p-5 rounded-xl border border-dashed border-border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <Plus size={20} className="text-muted-foreground" />
              </div>
              <div className="text-center">
                <div className="text-[14px] font-medium text-foreground">All 18+</div>
                <div className="text-[12px] text-muted-foreground mt-0.5">Browse all categories</div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="py-16 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[12px] uppercase tracking-[0.04em] font-medium text-muted-foreground mb-1">Built for confidence</p>
          <h2 className="text-[28px] font-semibold text-foreground">Trust & Safety</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card border border-border rounded-xl p-6">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] dark:bg-primary/10 flex items-center justify-center mb-4">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="text-[15px] font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-[14px] text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-card border-y border-border" id="how-it-works">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[12px] uppercase tracking-[0.04em] font-medium text-muted-foreground mb-1">The process</p>
            <h2 className="text-[28px] font-semibold text-foreground">3 steps. Zero friction.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map(({ step, title, desc }) => (
              <div key={step} className="rounded-xl border border-border bg-background p-6">
                <div className="w-10 h-10 rounded-lg border border-border bg-secondary flex items-center justify-center mb-4">
                  <span className="text-[12px] font-semibold text-muted-foreground">{step}</span>
                </div>
                <h3 className="text-[18px] font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-[14px] text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Locations */}
      <section className="py-16 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[12px] uppercase tracking-[0.04em] font-medium text-muted-foreground mb-1">Explore your area</p>
            <h2 className="text-[28px] font-semibold text-foreground">Popular locations</h2>
          </div>
          <button onClick={() => navigate("/map")} className="hidden md:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-[#059669] transition-colors">
            View on map <ArrowRight size={15} />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { city: "Brooklyn, NY",    listings: "1.2k" },
            { city: "Denver, CO",      listings: "1.1k" },
            { city: "Portland, OR",    listings: "980" },
            { city: "Austin, TX",      listings: "1.4k" },
            { city: "Santa Cruz, CA",  listings: "760" },
            { city: "Chicago, IL",     listings: "1.9k" },
          ].map(({ city, listings }) => (
            <button
              key={city}
              onClick={() => navigate("/map?loc=" + encodeURIComponent(city))}
              className="rounded-2xl border border-border bg-card px-4 py-5 text-left hover:border-primary/30 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-1 mb-1">
                <MapPin size={12} className="text-primary" />
              </div>
              <div className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">{city}</div>
              <div className="text-[12px] text-muted-foreground">{listings} listings</div>
            </button>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-card border-y border-border">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[12px] uppercase tracking-[0.04em] font-medium text-muted-foreground mb-1">Real stories</p>
            <h2 className="text-[28px] font-semibold text-foreground">Loved by the community</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Jamie L.",
                role: "Renter",
                avatar: "JL",
                rating: 5,
                quote: "I needed a Sony FX3 for a weekend shoot and rented one in my area for a fraction of the purchase price. The whole process — booking, pickup, return — was seamless. Will use RentConnect for every project.",
              },
              {
                name: "Marcus R.",
                role: "Owner",
                avatar: "MR",
                rating: 5,
                quote: "My cinema camera kit was sitting idle between jobs. Now it earns $600–900 a month just from weekend rentals. The escrow system means I never worry about damage or payment disputes.",
              },
              {
                name: "Priya T.",
                role: "Renter",
                avatar: "PT",
                rating: 5,
                quote: "Found the perfect paddle board 2 miles away for a day trip. The owner was super responsive and the Trust Score system made me feel confident. Saved so much vs. a rental shop!",
              },
            ].map(({ name, role, avatar, rating, quote }) => (
              <div key={name} className="bg-background border border-border rounded-2xl p-6">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-[#F59E0B] text-[#F59E0B]" />
                  ))}
                </div>
                <p className="text-[14px] text-muted-foreground leading-relaxed mb-5">"{quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                    {avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-[13px] text-foreground">{name}</div>
                    <div className="text-[12px] text-muted-foreground">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Owner Earnings CTA */}
      <section className="py-16 max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <DollarSign size={16} className="text-primary" />
              <span className="text-[12px] uppercase tracking-[0.04em] font-semibold text-primary">Passive income</span>
            </div>
            <h2 className="text-[1.6rem] font-bold text-foreground mb-3">Turn idle gear into income</h2>
            <p className="text-muted-foreground text-[15px] mb-6">List your camera, bike, tools, or any high-quality item and earn money while it's not in use. Our owners earn an average of $740/month per listing.</p>
            <div className="flex flex-wrap gap-4 mb-6">
              {[
                { icon: TrendingUp, text: "Avg $740/month per listing" },
                { icon: Shield, text: "Escrow deposit protection" },
                { icon: CheckCircle, text: "Free to list, no upfront cost" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-[13px] text-foreground">
                  <Icon size={14} className="text-primary" /> {text}
                </div>
              ))}
            </div>
            <button onClick={() => navigate("/list-item")} className="px-6 py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
              Start listing for free
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Photography gear", income: "$920/mo" },
              { label: "Power tools", income: "$310/mo" },
              { label: "Camping equipment", income: "$480/mo" },
              { label: "Sports equipment", income: "$620/mo" },
            ].map(({ label, income }) => (
              <div key={label} className="bg-card border border-border rounded-2xl p-4 text-center">
                <div className="text-[1.2rem] font-bold text-primary mb-0.5">{income}</div>
                <div className="text-[12px] text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-14 bg-card border-y border-border">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Mail size={20} className="text-primary" />
          </div>
          <h2 className="text-[1.3rem] font-bold text-foreground mb-2">Stay in the loop</h2>
          <p className="text-muted-foreground text-sm mb-6">Get new listing alerts, rental tips, and community spotlights. No spam, ever.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 border border-border bg-background rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <button type="submit" className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 max-w-[1200px] mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-[28px] font-semibold text-foreground mb-3">Have something people need?</h2>
        <p className="text-[16px] text-muted-foreground mb-8 max-w-md mx-auto">
          List your item in minutes and start earning from things you already own.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={() => navigate("/list-item")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors"
          >
            Start Listing for Free
          </button>
          <button
            onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:bg-accent transition-colors"
          >
            Browse Listings
          </button>
        </div>
      </section>

    </div>
  );
}
