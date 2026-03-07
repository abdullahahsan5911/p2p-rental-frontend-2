import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Sun, Moon, Tent } from "lucide-react";

const NAV_LINKS = [
  { label: "Explore", path: "/explore" },
  { label: "Map", path: "/map" },
  { label: "Categories", path: "/categories" },
  { label: "Trending", path: "/trending" },
  { label: "How It Works", path: "/how-it-works" },
  { label: "Dashboard", path: "/dashboard" },
];

const MOBILE_EXTRA_LINKS = [
  { label: "Nearby", path: "/nearby" },
  { label: "My Bookings", path: "/my-bookings" },
  { label: "Messages", path: "/messages" },
  { label: "Favorites", path: "/favorites" },
  { label: "Settings", path: "/settings" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem("rentconnect-theme");
    setIsDark(saved === "dark");
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("rentconnect-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("rentconnect-theme", "light");
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
              <Tent size={14} className="text-white" />
            </span>
            <span className="text-[15px] font-semibold text-foreground">
              Rent<span className="text-primary">Connect</span>
            </span>
          </Link>

          {/* Nav links — desktop */}
          <div className="hidden md:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm rounded-md transition-colors font-medium ${
                    active
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggleDark}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* Log in */}
            <Link
              to="/login"
              className="hidden sm:inline-flex text-sm font-medium text-muted-foreground hover:text-foreground px-3 py-2 transition-colors"
            >
              Log in
            </Link>

            {/* Post a Listing */}
            <Link
              to="/list-item"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-[#059669] transition-colors"
            >
              Post a Listing
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-card px-6 py-4 space-y-1">
          {[...NAV_LINKS, ...MOBILE_EXTRA_LINKS].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`block px-3 py-2.5 text-sm rounded-lg transition-colors font-medium ${
                location.pathname === link.path
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-border mt-2 flex flex-col gap-2">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground font-medium"
            >
              Log in
            </Link>
            <Link
              to="/list-item"
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2.5 text-sm bg-primary text-white rounded-lg text-center font-medium hover:bg-[#059669] transition-colors"
            >
              Post a Listing
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
