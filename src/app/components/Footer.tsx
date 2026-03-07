import { Link } from "react-router";
import { Twitter, Instagram, Linkedin, Facebook } from "lucide-react";

const FOOTER_LINKS: Record<string, { label: string; path: string }[]> = {
  Product: [
    { label: "Explore Listings", path: "/explore" },
    { label: "Post a Listing", path: "/list-item" },
    { label: "Categories", path: "/categories" },
    { label: "Trending", path: "/trending" },
    { label: "Nearby", path: "/nearby" },
  ],
  Company: [
    { label: "About RentConnect", path: "/about" },
    { label: "How It Works", path: "/how-it-works" },
    { label: "Trust & Safety", path: "/safety" },
    { label: "Contact Us", path: "/contact" },
    { label: "FAQ", path: "/faq" },
  ],
  Support: [
    { label: "Help Center", path: "/faq" },
    { label: "My Bookings", path: "/my-bookings" },
    { label: "Messages", path: "/messages" },
    { label: "Dispute Resolution", path: "/contact" },
    { label: "Refund Policy", path: "/refund-policy" },
  ],
  Legal: [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms of Service", path: "/terms" },
    { label: "Refund Policy", path: "/refund-policy" },
    { label: "Safety Guidelines", path: "/safety" },
  ],
};

const SOCIAL_ICONS = [
  { Icon: Twitter, label: "Twitter" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Facebook, label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="bg-[#111827]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-white text-xs font-bold">R</span>
              </span>
              <span className="text-white font-semibold text-[15px]">RentConnect</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#9CA3AF] mb-5">
              Peer-to-peer rentals built on trust, community, and smart technology.
            </p>
            <div className="flex items-center gap-2">
              {SOCIAL_ICONS.map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-[#1F2937] flex items-center justify-center text-[#6B7280] hover:text-white hover:border-[#374151] transition-colors"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-sm font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="text-sm text-[#9CA3AF] hover:text-[#10B981] transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1F2937] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#6B7280]">
            © 2026 RentConnect. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-sm text-[#6B7280] hover:text-[#10B981] transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="text-sm text-[#6B7280] hover:text-[#10B981] transition-colors">
              Terms
            </Link>
            <Link to="/safety" className="text-sm text-[#6B7280] hover:text-[#10B981] transition-colors">
              Safety
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
