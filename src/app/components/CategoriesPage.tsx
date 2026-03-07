import { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router";
import {
  Camera, Bike, Package, Wrench, Waves, Zap, Car, Home, Music, Baby, PawPrint, Dumbbell,
  PartyPopper, Gamepad2, Shirt, Luggage, Snowflake, Palette,
  ArrowRight, Search, ChevronLeft, ChevronRight, Star, MapPin, Heart,
  Grid3X3, TrendingUp, type LucideIcon,
} from "lucide-react";
import { useStore } from "../../data/store";
import type { Listing } from "../../data/types";

interface CategoryDef {
  icon: LucideIcon;
  label: string;
  dataLabel: string; // matches initialData category field
  count: string;
  gradient: string;
  lightClass: string;
  image: string;
  description: string;
  subcategories: string[];
}

const ALL_CATEGORIES: CategoryDef[] = [
  { icon: Camera, label: "Photography", dataLabel: "Photography", count: "2,400", gradient: "from-blue-600 to-blue-900", lightClass: "bg-blue-50 text-blue-600", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700&q=80", description: "Professional cameras, lenses, lighting rigs, and full studio kits for any shoot.", subcategories: ["Cameras", "Lenses", "Lighting", "Tripods", "Studio Gear", "Drones"] },
  { icon: Bike, label: "Sports", dataLabel: "Sports", count: "4,100", gradient: "from-orange-500 to-red-700", lightClass: "bg-orange-50 text-orange-600", image: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=700&q=80", description: "Bikes, boards, scooters, and all-terrain gear built for every kind of thrill.", subcategories: ["Mountain Bikes", "Road Bikes", "Skateboards", "Scooters", "Helmets", "Sport Gear"] },
  { icon: Package, label: "Outdoors", dataLabel: "Outdoors", count: "3,200", gradient: "from-green-600 to-emerald-800", lightClass: "bg-green-50 text-green-600", image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=700&q=80", description: "Camping tents, sleeping bags, backpacks, and complete adventure bundles.", subcategories: ["Tents", "Sleeping Bags", "Backpacks", "Cooking Gear", "Climbing", "Lanterns"] },
  { icon: Zap, label: "Tech & Gadgets", dataLabel: "Tech", count: "1,800", gradient: "from-yellow-500 to-amber-700", lightClass: "bg-yellow-50 text-yellow-600", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&q=80", description: "Laptops, projectors, VR headsets, drones, and the smartest devices around.", subcategories: ["Laptops", "Projectors", "VR Headsets", "Drones", "Smart Speakers", "Tablets"] },
  { icon: Wrench, label: "Tools", dataLabel: "Tools", count: "5,600", gradient: "from-red-600 to-red-900", lightClass: "bg-red-50 text-red-600", image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=700&q=80", description: "Power tools, hand tools, ladders, and professional-grade construction gear.", subcategories: ["Power Drills", "Saws", "Ladders", "Woodworking", "Concrete", "Garden Tools"] },
  { icon: Waves, label: "Water Sports", dataLabel: "Water Sports", count: "980", gradient: "from-cyan-500 to-blue-700", lightClass: "bg-cyan-50 text-cyan-600", image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=700&q=80", description: "Surfboards, kayaks, SUP boards, wetsuits, and all water-ready gear.", subcategories: ["Surfboards", "Kayaks", "SUP Boards", "Wetsuits", "Snorkel Gear", "Life Vests"] },
  { icon: Car, label: "Vehicles", dataLabel: "Vehicles", count: "640", gradient: "from-indigo-600 to-violet-800", lightClass: "bg-indigo-50 text-indigo-600", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=700&q=80", description: "Cars, motorcycles, vans, e-bikes, and personal mobility for every trip.", subcategories: ["Cars", "Motorcycles", "Vans", "E-Bikes", "Scooters", "Boats"] },
  { icon: Home, label: "Home & Garden", dataLabel: "Home & Garden", count: "1,200", gradient: "from-amber-500 to-orange-700", lightClass: "bg-amber-50 text-amber-600", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=80", description: "Pressure washers, lawn equipment, party supplies, and home improvement gear.", subcategories: ["Pressure Washers", "Lawn Mowers", "Party Supplies", "Furniture", "Kitchen", "Cleaning"] },
  { icon: Music, label: "Music & Audio", dataLabel: "Music & Audio", count: "870", gradient: "from-purple-600 to-violet-800", lightClass: "bg-purple-50 text-purple-600", image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=700&q=80", description: "Keyboards, guitars, DJ gear, microphones, amps, and complete PA systems.", subcategories: ["Keyboards", "Guitars", "DJ Gear", "Microphones", "Amps", "PA Systems"] },
  { icon: Baby, label: "Kids & Baby", dataLabel: "Kids & Baby", count: "430", gradient: "from-pink-500 to-rose-700", lightClass: "bg-pink-50 text-pink-600", image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=700&q=80", description: "Strollers, car seats, play yards, toys, and essential baby travel gear.", subcategories: ["Strollers", "Car Seats", "Toys", "Play Yards", "Monitors", "Carriers"] },
  { icon: PawPrint, label: "Pet Gear", dataLabel: "Pet Gear", count: "290", gradient: "from-lime-500 to-green-700", lightClass: "bg-lime-50 text-lime-600", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=700&q=80", description: "Dog hiking packs, carriers, kennels, grooming tools, and pet accessories.", subcategories: ["Carriers", "Hiking Packs", "Kennels", "Grooming", "Leashes", "Bowls"] },
  { icon: Dumbbell, label: "Fitness", dataLabel: "Fitness", count: "520", gradient: "from-rose-600 to-pink-800", lightClass: "bg-rose-50 text-rose-600", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80", description: "Barbells, cardio machines, yoga equipment, and full home gym setups.", subcategories: ["Free Weights", "Barbells", "Cardio Machines", "Yoga", "Resistance Bands", "Recovery"] },
  { icon: PartyPopper, label: "Party & Events", dataLabel: "Party & Events", count: "760", gradient: "from-fuchsia-500 to-purple-700", lightClass: "bg-fuchsia-50 text-fuchsia-600", image: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=700&q=80", description: "Event tents, tables, sound systems, lighting rigs, and full party kits.", subcategories: ["Tents & Canopies", "Tables & Chairs", "Sound Systems", "Event Lighting", "Photo Booths", "Generators"] },
  { icon: Gamepad2, label: "Gaming", dataLabel: "Gaming", count: "340", gradient: "from-slate-700 to-gray-900", lightClass: "bg-slate-100 text-slate-600", image: "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=700&q=80", description: "Gaming consoles, VR headsets, gaming chairs, monitors, and accessories.", subcategories: ["Consoles", "VR Headsets", "Gaming Chairs", "Monitors", "Keyboards", "Controllers"] },
  { icon: Shirt, label: "Fashion & Costumes", dataLabel: "Fashion & Costumes", count: "580", gradient: "from-teal-500 to-cyan-700", lightClass: "bg-teal-50 text-teal-600", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700&q=80", description: "Costumes, formal wear, wedding attire, vintage fashion, and themed outfits.", subcategories: ["Costumes", "Formal Wear", "Wedding", "Accessories", "Vintage", "Themed Outfits"] },
  { icon: Luggage, label: "Travel Gear", dataLabel: "Travel Gear", count: "420", gradient: "from-sky-500 to-blue-700", lightClass: "bg-sky-50 text-sky-600", image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=700&q=80", description: "Suitcases, travel backpacks, camera bags, locks, and all travel accessories.", subcategories: ["Suitcases", "Backpacks", "Camera Bags", "Adapters", "Locks", "Neck Pillows"] },
  { icon: Snowflake, label: "Winter Sports", dataLabel: "Winter Sports", count: "310", gradient: "from-blue-400 to-cyan-600", lightClass: "bg-blue-50 text-blue-500", image: "https://images.unsplash.com/photo-1551524559-8af4e6624178?w=700&q=80", description: "Skis, snowboards, boots, ice skates, sleds, and cold-weather gear.", subcategories: ["Skis", "Snowboards", "Boots", "Ice Skates", "Sleds", "Cold Weather Gear"] },
  { icon: Palette, label: "Art & Crafts", dataLabel: "Art & Crafts", count: "190", gradient: "from-orange-400 to-rose-600", lightClass: "bg-orange-50 text-orange-500", image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&q=80", description: "Easels, canvases, sculpting tools, calligraphy sets, and complete art kits.", subcategories: ["Easels & Stands", "Canvases", "Sculpting", "Calligraphy", "Drawing Tablets", "Craft Kits"] },
];

const FEATURED_LABELS = ["Photography", "Outdoors", "Vehicles", "Party & Events", "Water Sports", "Gaming"];

function ItemCard({ item }: { item: Listing }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false);
  return (
    <div
      onClick={() => navigate("/item/" + item.id)}
      className="group cursor-pointer rounded-xl overflow-hidden border border-border bg-card hover:shadow-lg transition-all hover:scale-[1.015]"
    >
      <div className="relative" style={{ paddingTop: "65%" }}>
        <img src={item.image} alt={item.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        <button
          onClick={(e) => { e.stopPropagation(); setLiked(v => !v); }}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
        >
          <Heart size={13} className={liked ? "fill-red-500 text-red-500" : "text-muted-foreground"} />
        </button>
        {item.badge && (
          <span className="absolute top-2.5 left-2.5 text-[10px] px-2 py-0.5 rounded-md bg-black/55 text-white font-medium">{item.badge}</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-[13px] font-medium text-foreground line-clamp-1 mb-1">{item.title}</h3>
        <div className="flex items-center gap-1 mb-1.5">
          <MapPin size={11} className="text-muted-foreground shrink-0" />
          <span className="text-[12px] text-muted-foreground truncate">{item.location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            <span className="text-[12px] text-foreground font-medium">{item.rating}</span>
            <span className="text-[11px] text-muted-foreground">({item.reviews})</span>
          </div>
          <span className="text-[14px] font-semibold text-primary">
            ${item.price}<span className="text-[11px] font-normal text-muted-foreground">/day</span>
          </span>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ cat, navigate }: { cat: CategoryDef; navigate: (p: string) => void }) {
  const Icon = cat.icon;
  return (
    <div className="text-center py-20">
      <div className={`w-16 h-16 rounded-2xl ${cat.lightClass} flex items-center justify-center mx-auto mb-4`}>
        <Icon size={28} />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">Coming soon — {cat.label}</h3>
      <p className="text-muted-foreground text-sm mb-6 max-w-[340px] mx-auto">Be the first to list in this category and earn early listing visibility.</p>
      <div className="flex gap-3 justify-center">
        <button onClick={() => navigate("/list-item")} className="px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">List Your Item</button>
        <button onClick={() => navigate("/explore")} className="px-6 py-2.5 rounded-xl border border-border text-sm font-medium hover:bg-accent transition-colors">Browse All Listings</button>
      </div>
    </div>
  );
}

export function CategoriesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { listings } = useStore();
  const [active, setActive] = useState<string | null>(() => {
    const cat = searchParams.get("cat");
    return cat && ALL_CATEGORIES.some(c => c.label === cat) ? cat : null;
  });
  const [subActive, setSubActive] = useState("All");
  const [search, setSearch] = useState("");
  const stripRef = useRef<HTMLDivElement>(null);

  // Sync if URL param changes (e.g. back/forward navigation)
  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && ALL_CATEGORIES.some(c => c.label === cat)) {
      setActive(cat);
      setSubActive("All");
    } else if (!cat) {
      setActive(null);
    }
  }, [searchParams]);

  const activeCat = active ? ALL_CATEGORIES.find(c => c.label === active) ?? null : null;

  const catListings = activeCat
    ? listings.filter(l => l.category === activeCat.dataLabel)
    : [];

  const visibleCategories = search
    ? ALL_CATEGORIES.filter(c => c.label.toLowerCase().includes(search.toLowerCase()))
    : ALL_CATEGORIES;

  function scrollStrip(dir: "left" | "right") {
    stripRef.current?.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
  }

  function selectCategory(label: string) {
    setActive(label);
    setSubActive("All");
    navigate("/categories?cat=" + encodeURIComponent(label), { replace: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="pt-16 min-h-screen bg-background">

      {/* ── Airbnb-style sticky horizontal category strip ── */}
      <div className="sticky top-16 z-30 bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center gap-1 h-[76px]">
          <button
            onClick={() => scrollStrip("left")}
            className="shrink-0 w-8 h-8 rounded-full border border-border bg-background flex items-center justify-center hover:bg-accent transition-colors"
          >
            <ChevronLeft size={14} />
          </button>

          <div
            ref={stripRef}
            className="flex gap-0.5 overflow-x-auto flex-1"
            style={{ scrollbarWidth: "none" }}
          >
            {/* All button */}
            <button
              onClick={() => { setActive(null); setSubActive("All"); navigate("/categories", { replace: false }); }}
              className={`shrink-0 flex flex-col items-center gap-1 px-4 py-2.5 min-w-[72px] transition-all border-b-2 ${
                active === null
                  ? "text-foreground border-foreground"
                  : "text-muted-foreground border-transparent hover:text-foreground hover:border-muted-foreground/40"
              }`}
            >
              <Grid3X3 size={22} />
              <span className="text-[11px] font-semibold whitespace-nowrap">All</span>
            </button>

            {ALL_CATEGORIES.map(({ icon: Icon, label }) => (
              <button
                key={label}
                onClick={() => selectCategory(label)}
                className={`shrink-0 flex flex-col items-center gap-1 px-4 py-2.5 min-w-[72px] transition-all border-b-2 ${
                  active === label
                    ? "text-foreground border-foreground"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:border-muted-foreground/40"
                }`}
              >
                <Icon size={22} />
                <span className="text-[11px] font-semibold whitespace-nowrap">{label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => scrollStrip("right")}
            className="shrink-0 w-8 h-8 rounded-full border border-border bg-background flex items-center justify-center hover:bg-accent transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {active === null ? (

        /* ── ALL CATEGORIES VIEW ── */
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">

          {/* Page header + search */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-[clamp(1.6rem,3.5vw,2.2rem)] font-bold text-foreground mb-1">Browse All Categories</h1>
              <p className="text-muted-foreground text-sm">18 categories · 25,000+ items available to rent today</p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-[260px] px-3.5 py-2.5 rounded-xl border border-border bg-card focus-within:border-primary/50 transition-colors">
              <Search size={14} className="text-muted-foreground shrink-0" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search categories..."
                className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Trending quick-picks */}
          {!search && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp size={15} className="text-primary" />
                <span className="text-[15px] font-bold text-foreground">Trending right now</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {ALL_CATEGORIES.slice(0, 6).map(({ icon: Icon, label, lightClass, count }) => (
                  <button
                    key={label}
                    onClick={() => selectCategory(label)}
                    className="group flex flex-col items-center gap-2 p-4 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${lightClass}`}>
                      <Icon size={20} />
                    </div>
                    <span className="text-[12px] font-semibold text-foreground text-center leading-tight">{label}</span>
                    <span className="text-[11px] text-muted-foreground">{count}+</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Full category icon grid */}
          <div className="mb-12">
            <h2 className="text-[15px] font-bold text-foreground mb-5">
              {search ? `Results for "${search}"` : "All Categories"}
              <span className="ml-2 text-muted-foreground font-normal text-sm">({visibleCategories.length})</span>
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-3">
              {visibleCategories.map(({ icon: Icon, label, lightClass, count }) => (
                <button
                  key={label}
                  onClick={() => selectCategory(label)}
                  className="group flex flex-col items-center gap-2.5 p-4 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-all text-center"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${lightClass}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-foreground leading-tight">{label}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{count}+</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Featured image collection cards */}
          {!search && (
            <>
              <h2 className="text-[15px] font-bold text-foreground mb-5">Popular Collections</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {ALL_CATEGORIES.filter(c => FEATURED_LABELS.includes(c.label)).map(({ icon: Icon, label, count, gradient, image, description }) => (
                  <button
                    key={label}
                    onClick={() => selectCategory(label)}
                    className="group relative overflow-hidden rounded-2xl cursor-pointer text-left h-[200px]"
                  >
                    <img src={image} alt={label} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-75 group-hover:opacity-85 transition-opacity`} />
                    <div className="absolute inset-0 p-5 flex flex-col justify-end">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={15} className="text-white" />
                        <span className="text-[15px] font-bold text-white">{label}</span>
                      </div>
                      <p className="text-xs text-white/80 line-clamp-2 mb-1">{description}</p>
                      <span className="text-xs text-white/70">{count}+ listings · Explore →</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Recent listings */}
              {listings.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-[15px] font-bold text-foreground">Recently Added</h2>
                    <button onClick={() => navigate("/explore")} className="text-sm text-primary hover:underline flex items-center gap-1">
                      View all <ArrowRight size={13} />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {listings.slice(0, 10).map(item => <ItemCard key={item.id} item={item} />)}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

      ) : (

        /* ── SPECIFIC CATEGORY VIEW ── */
        <div>
          {/* Category hero banner */}
          {activeCat && (
            <div className="relative overflow-hidden h-[240px] sm:h-[280px]">
              <img src={activeCat.image} alt={activeCat.label} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-r ${activeCat.gradient} opacity-80`} />
              <div className="absolute inset-0 flex flex-col justify-end px-6 lg:px-12 pb-8 max-w-[1400px] mx-auto">
                <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                  <button onClick={() => { setActive(null); setSubActive("All"); navigate("/categories", { replace: false }); }} className="hover:text-white transition-colors">All Categories</button>
                  <span>/</span>
                  <span className="text-white font-medium">{activeCat.label}</span>
                </div>
                <h1 className="text-[clamp(1.7rem,4vw,2.8rem)] font-bold text-white drop-shadow">{activeCat.label}</h1>
                <p className="text-white/90 text-sm mt-1.5 max-w-[500px] drop-shadow">{activeCat.description}</p>
                <span className="text-white/70 text-xs mt-1.5">{activeCat.count}+ listings available</span>
              </div>
            </div>
          )}

          <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">

            {/* Subcategory filter pills */}
            {activeCat && (
              <div className="flex gap-2 overflow-x-auto pb-1 mb-8" style={{ scrollbarWidth: "none" }}>
                <button
                  onClick={() => setSubActive("All")}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${subActive === "All" ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:text-foreground"}`}
                >
                  All {activeCat.label}
                </button>
                {activeCat.subcategories.map(sub => (
                  <button
                    key={sub}
                    onClick={() => setSubActive(sub)}
                    className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${subActive === sub ? "bg-foreground text-background" : "border border-border text-muted-foreground hover:text-foreground"}`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}

            {/* Items grid or empty state */}
            {catListings.length > 0 ? (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  <span className="text-foreground font-semibold text-base">{catListings.length}</span> items in {activeCat?.label}
                  {subActive !== "All" && <> · <span className="text-foreground font-medium">{subActive}</span></>}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {catListings.map(item => <ItemCard key={item.id} item={item} />)}
                </div>
              </>
            ) : (
              <EmptyState cat={activeCat!} navigate={navigate} />
            )}

            {/* More categories row */}
            <div className="mt-14 pt-10 border-t border-border">
              <h2 className="text-[15px] font-bold text-foreground mb-5">More categories to explore</h2>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {ALL_CATEGORIES.filter(c => c.label !== active).slice(0, 6).map(({ icon: Icon, label, lightClass, count }) => (
                  <button
                    key={label}
                    onClick={() => selectCategory(label)}
                    className="group flex flex-col items-center gap-2 p-4 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all text-center"
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${lightClass}`}>
                      <Icon size={18} />
                    </div>
                    <span className="text-[12px] font-semibold text-foreground leading-tight">{label}</span>
                    <span className="text-[11px] text-muted-foreground">{count}+</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
