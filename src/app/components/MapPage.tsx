import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Filter, MapPin, Search, Star } from "lucide-react";

const MAP_ITEMS = [
  {
    id: 1,
    title: "Sony FX3 Cinema Camera Kit",
    category: "Photography",
    price: 85,
    rating: 4.97,
    trustScore: 96,
    lat: 40.678,
    lng: -73.944,
    location: "Brooklyn, NY",
  },
  {
    id: 2,
    title: "Trek Marlin 7 Mountain Bike",
    category: "Sports",
    price: 32,
    rating: 4.91,
    trustScore: 91,
    lat: 39.742,
    lng: -104.988,
    location: "Denver, CO",
  },
  {
    id: 3,
    title: "4-Person Camping Bundle",
    category: "Outdoors",
    price: 48,
    rating: 4.88,
    trustScore: 88,
    lat: 45.523,
    lng: -122.676,
    location: "Portland, OR",
  },
  {
    id: 4,
    title: "DJI Mavic 3 Pro Drone",
    category: "Tech",
    price: 120,
    rating: 4.99,
    trustScore: 99,
    lat: 30.267,
    lng: -97.743,
    location: "Austin, TX",
  },
  {
    id: 5,
    title: "Longboard Surfboard 9'2\"",
    category: "Water Sports",
    price: 38,
    rating: 4.85,
    trustScore: 87,
    lat: 36.974,
    lng: -122.028,
    location: "Santa Cruz, CA",
  },
  {
    id: 6,
    title: "DeWalt Power Tool Set (12pc)",
    category: "Tools",
    price: 55,
    rating: 4.93,
    trustScore: 94,
    lat: 41.878,
    lng: -87.63,
    location: "Chicago, IL",
  },
];

const categories = ["All", "Photography", "Sports", "Outdoors", "Tech", "Tools", "Water Sports"];

function createPricePin(price: number, selected: boolean) {
  return L.divIcon({
    className: "",
    iconAnchor: [22, 40],
    popupAnchor: [0, -34],
    html: `
      <div style="display:flex;flex-direction:column;align-items:center;">
        <div style="
          min-width:44px;
          height:34px;
          border-radius:999px;
          padding:0 10px;
          display:flex;
          align-items:center;
          justify-content:center;
          font:700 12px Space Grotesk, sans-serif;
          color:#233142;
          background:${selected ? "#8aa9c0" : "#ffffff"};
          border:1px solid #cfd8df;
          box-shadow:0 6px 18px rgba(35,49,66,0.16);
        ">$${price}</div>
        <div style="
          width:0;height:0;
          border-left:7px solid transparent;
          border-right:7px solid transparent;
          border-top:9px solid ${selected ? "#8aa9c0" : "#ffffff"};
          margin-top:-1px;
        "></div>
      </div>
    `,
  });
}

function MapSizeInvalidator() {
  const map = useMap();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      map.invalidateSize();
    }, 120);

    return () => window.clearTimeout(timeoutId);
  }, [map]);

  return null;
}

export function MapPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    return MAP_ITEMS.filter((item) => {
      const queryMatch =
        !query ||
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.location.toLowerCase().includes(query.toLowerCase());
      const categoryMatch = selectedCategory === "All" || item.category === selectedCategory;
      const priceMatch = item.price <= maxPrice;
      return queryMatch && categoryMatch && priceMatch;
    });
  }, [maxPrice, query, selectedCategory]);

  const selectedItem = filteredItems.find((item) => item.id === selectedId) || null;

  return (
    <div className="mt-16 h-[calc(100vh-4rem)] flex flex-col bg-background">
      <div className="border-b border-border bg-card/80 backdrop-blur px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2 items-center">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-background min-w-[240px] flex-1 max-w-sm">
            <Search size={16} className="text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search city or item"
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-background text-sm">
            <Filter size={15} className="text-muted-foreground" />
            <span className="text-muted-foreground">Max price:</span>
            <input
              type="range"
              min={20}
              max={200}
              step={5}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="accent-primary"
            />
            <span className="font-semibold text-foreground">${maxPrice}</span>
          </div>

          <div className="flex gap-1 overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-2 rounded-lg text-xs border transition-colors whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-primary/15 border-primary/40 text-foreground"
                    : "bg-card border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        <aside className="hidden lg:flex lg:w-[320px] border-r border-border bg-card/70 flex-col min-h-0">
          <div className="px-4 py-3 border-b border-border">
            <div className="text-sm font-semibold">Map Results</div>
            <div className="text-xs text-muted-foreground mt-0.5">{filteredItems.length} items available</div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredItems.map((item) => {
              const selected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full text-left p-3 border-b border-border transition-colors ${
                    selected ? "bg-primary/10" : "hover:bg-accent"
                  }`}
                >
                  <div className="text-sm font-semibold leading-snug">{item.title}</div>
                  <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <MapPin size={11} />
                    {item.location}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-primary font-semibold">${item.price}/day</span>
                    <span className="text-muted-foreground">Trust {item.trustScore}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="flex-1 relative min-h-0">
          <MapContainer center={[39.5, -98.35]} zoom={4} style={{ width: "100%", height: "100%" }} zoomControl={true}>
            <MapSizeInvalidator />
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
            />

            {filteredItems.map((item) => (
              <Marker
                key={item.id}
                position={[item.lat, item.lng]}
                icon={createPricePin(item.price, selectedId === item.id)}
                eventHandlers={{ click: () => setSelectedId(item.id) }}
              >
                <Popup>
                  <div className="min-w-[180px]">
                    <div className="font-semibold text-sm">{item.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{item.location}</div>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="font-semibold text-primary">${item.price}/day</span>
                      <span className="inline-flex items-center gap-1 text-foreground/80">
                        <Star size={11} className="fill-[#eab308] text-[#eab308]" />
                        {item.rating}
                      </span>
                    </div>
                    <button
                      onClick={() => navigate(`/item/${item.id}`)}
                      className="mt-3 w-full rounded-lg bg-primary/20 border border-primary/30 text-foreground text-xs py-2 font-semibold"
                    >
                      View details
                    </button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {selectedItem && (
            <div className="absolute right-4 bottom-4 w-[280px] rounded-2xl border border-border bg-card shadow-lg p-4 z-[500]">
              <div className="text-sm font-semibold">{selectedItem.title}</div>
              <div className="text-xs text-muted-foreground mt-1">{selectedItem.location}</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-primary font-semibold">${selectedItem.price}/day</span>
                <span className="text-xs text-muted-foreground">Trust {selectedItem.trustScore}</span>
              </div>
              <button
                onClick={() => navigate(`/item/${selectedItem.id}`)}
                className="mt-3 w-full rounded-lg bg-primary/20 border border-primary/30 text-foreground text-sm py-2 font-semibold"
              >
                Open item
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
