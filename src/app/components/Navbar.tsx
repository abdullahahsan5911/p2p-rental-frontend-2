import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Zap, MessageCircle } from "lucide-react";

const SAMPLE_MESSAGES = [
  {
    id: 1,
    sender: "Alex Chen",
    message: "Is the camera still available for this weekend?",
    time: "2m ago",
    unread: true,
  },
  {
    id: 2,
    sender: "Maria Rodriguez", 
    message: "Thanks for the quick delivery! Great item.",
    time: "1h ago",
    unread: true,
  },
  {
    id: 3,
    sender: "David Kim",
    message: "Can we extend the rental by 2 days?",
    time: "3h ago",
    unread: false,
  },
];

const NAV_LINKS = [
  { label: "Explore", path: "/explore" },
  { label: "Map", path: "/map" },
  { label: "List Item", path: "/list-item" },
  { label: "Dashboard", path: "/dashboard" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("rentconnect-theme", "light");
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg grid place-items-center text-foreground" style={{ background: "linear-gradient(135deg,#d7e5ef,#b8cddf)" }}>
              <Zap size={16} className="fill-current" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              Rent<span className="text-primary">Connect</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 text-sm rounded-lg transition-colors ${
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-foreground/70 hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {/* Message Notification */}
            <div className="relative group">
              <button className="relative w-9 h-9 rounded-lg border border-border/80 bg-card grid place-items-center hover:bg-accent transition-colors">
                <MessageCircle size={16} className="text-foreground/70" />
                {/* Notification badge */}
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                  {SAMPLE_MESSAGES.filter(msg => msg.unread).length}
                </span>
              </button>

              {/* Messages dropdown on hover */}
              <div className="absolute right-0 top-12 w-80 bg-card border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-3 border-b border-border">
                  <h3 className="font-semibold text-foreground">Messages</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {SAMPLE_MESSAGES.map((message) => (
                    <div key={message.id} className="p-3 hover:bg-accent transition-colors border-b border-border last:border-b-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground text-sm">{message.sender}</span>
                            {message.unread && <span className="w-2 h-2 bg-primary rounded-full"></span>}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{message.message}</p>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{message.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-border">
                  <button className="w-full text-center text-sm text-primary hover:text-primary/80 font-medium">
                    View all messages
                  </button>
                </div>
              </div>
            </div>

            <Link
              to="/list-item"
              className="hidden md:inline-flex px-4 py-2 text-sm font-semibold text-foreground rounded-lg"
              style={{ background: "linear-gradient(135deg,#8cb8d2,#7f9dc9)" }}
            >
              Start Listing
            </Link>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden w-9 h-9 rounded-lg border border-border/80 bg-card grid place-items-center"
              aria-label="Open mobile menu"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-3 border-t border-border/60">
            <div className="pt-3 space-y-1">
              {NAV_LINKS.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2 text-sm rounded-lg ${
                      active ? "bg-primary/15 text-primary" : "text-foreground/75 hover:bg-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
