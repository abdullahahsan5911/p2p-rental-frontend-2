import { useNavigate } from "react-router";
import { Camera, Bike, Package, Wrench, Waves, Zap, Car, Home, Music, Baby, PawPrint, Dumbbell, ArrowRight } from "lucide-react";
import { useStore } from "../../data/store";

const ALL_CATEGORIES = [
  { icon: Camera, label: "Photography", count: "2,400", color: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" },
  { icon: Bike, label: "Sports", count: "4,100", color: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400" },
  { icon: Package, label: "Outdoors", count: "3,200", color: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400" },
  { icon: Zap, label: "Tech", count: "1,800", color: "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400" },
  { icon: Wrench, label: "Tools", count: "5,600", color: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400" },
  { icon: Waves, label: "Water Sports", count: "980", color: "bg-cyan-50 dark:bg-cyan-900/20 text-cyan-600 dark:text-cyan-400" },
  { icon: Car, label: "Vehicles", count: "640", color: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400" },
  { icon: Home, label: "Home & Garden", count: "1,200", color: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400" },
  { icon: Music, label: "Music & Audio", count: "870", color: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400" },
  { icon: Baby, label: "Kids & Baby", count: "430", color: "bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400" },
  { icon: PawPrint, label: "Pet Gear", count: "290", color: "bg-lime-50 dark:bg-lime-900/20 text-lime-600 dark:text-lime-400" },
  { icon: Dumbbell, label: "Fitness", count: "520", color: "bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400" },
];

export function CategoriesPage() {
  const navigate = useNavigate();
  const { listings } = useStore();

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-card border-b border-border py-14">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <h1 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-foreground mb-2">Browse by Category</h1>
          <p className="text-muted-foreground">Find exactly what you need — from camera kits to camping bundles.</p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-14">
        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-16">
          {ALL_CATEGORIES.map(({ icon: Icon, label, count, color }) => {
            const catCount = listings.filter((l) => l.category === label).length || parseInt(count.replace(",",""));
            return (
              <button
                key={label}
                onClick={() => navigate("/explore?cat=" + encodeURIComponent(label))}
                className="group flex flex-col items-start gap-4 p-6 rounded-xl border border-border bg-card hover:border-primary/30 hover:shadow-md transition-all duration-200 text-left"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-foreground group-hover:text-primary transition-colors">{label}</div>
                  <div className="text-[13px] text-muted-foreground mt-0.5">{catCount.toLocaleString()}+ listings</div>
                </div>
                <ArrowRight size={14} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </button>
            );
          })}
        </div>

        {/* Popular in each category */}
        {ALL_CATEGORIES.slice(0, 4).map(({ label }) => {
          const items = listings.filter((l) => l.category === label).slice(0, 3);
          if (items.length === 0) return null;
          return (
            <div key={label} className="mb-12">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-[1.1rem] font-bold text-foreground">{label}</h2>
                <button onClick={() => navigate("/explore?cat=" + encodeURIComponent(label))}
                  className="text-sm text-primary hover:underline flex items-center gap-1">
                  See all <ArrowRight size={13} />
                </button>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {items.map((item) => (
                  <div key={item.id} onClick={() => navigate("/item/" + item.id)}
                    className="flex gap-3 rounded-xl border border-border bg-card p-4 cursor-pointer hover:shadow-md transition-all">
                    <img src={item.image} alt={item.title} className="w-16 h-16 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-foreground line-clamp-1">{item.title}</div>
                      <div className="text-[12px] text-muted-foreground">{item.location}</div>
                      <div className="text-[14px] font-semibold text-primary mt-1">${item.price}/day</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
