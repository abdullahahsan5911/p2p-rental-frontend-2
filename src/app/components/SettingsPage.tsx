import { useState } from "react";
import { useStore } from "../../data/store";
import { User, Bell, Shield, Lock, Trash2, ChevronRight, Check } from "lucide-react";

const TABS = [
  { id: "profile", label: "Profile", Icon: User },
  { id: "notifications", label: "Notifications", Icon: Bell },
  { id: "privacy", label: "Privacy", Icon: Shield },
  { id: "security", label: "Security", Icon: Lock },
] as const;

type Tab = typeof TABS[number]["id"];

export function SettingsPage() {
  const { user } = useStore();
  const [tab, setTab] = useState<Tab>("profile");
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    firstName: user.firstName,
    lastName: user.lastName,
    email: "you@example.com",
    bio: "",
    location: "",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8 py-12">
        <h1 className="text-[1.5rem] font-bold text-foreground mb-8">Settings</h1>

        <div className="grid lg:grid-cols-[220px_1fr] gap-8">
          {/* Sidebar tabs */}
          <nav className="flex flex-col gap-1">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  tab === id ? "bg-primary/10 text-primary" : "text-foreground hover:bg-accent"
                }`}
              >
                <Icon size={15} />
                {label}
                <ChevronRight size={13} className="ml-auto text-muted-foreground" />
              </button>
            ))}
          </nav>

          {/* Panel */}
          <div className="bg-card border border-border rounded-2xl p-6">
            {tab === "profile" && (
              <div>
                <h2 className="font-semibold text-foreground mb-5">Profile information</h2>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-xl">
                    {form.firstName[0]}{form.lastName[0]}
                  </div>
                  <button className="text-sm text-primary font-medium hover:underline">Change photo</button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {["firstName","lastName"].map((field) => (
                    <div key={field}>
                      <label className="block text-xs font-medium text-foreground mb-1.5 capitalize">{field === "firstName" ? "First name" : "Last name"}</label>
                      <input value={form[field as "firstName" | "lastName"]} onChange={(e) => setForm({...form, [field]: e.target.value})}
                        className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-foreground mb-1.5">Email</label>
                    <input value={form.email} onChange={(e) => setForm({...form, email: e.target.value})}
                      className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Location</label>
                    <input value={form.location} onChange={(e) => setForm({...form, location: e.target.value})}
                      placeholder="City, State" className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-xs font-medium text-foreground mb-1.5">Bio</label>
                  <textarea value={form.bio} onChange={(e) => setForm({...form, bio: e.target.value})}
                    placeholder="Tell renters a bit about yourself…" rows={3}
                    className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary resize-none" />
                </div>
                <button onClick={handleSave} className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
                  {saved ? <><Check size={14} /> Saved!</> : "Save changes"}
                </button>
              </div>
            )}

            {tab === "notifications" && (
              <div>
                <h2 className="font-semibold text-foreground mb-5">Notification preferences</h2>
                {[
                  { label: "New booking requests", desc: "When someone requests to rent your item" },
                  { label: "Booking status updates", desc: "Confirmations, cancellations, and completions" },
                  { label: "New messages", desc: "When you receive a message from another user" },
                  { label: "Reviews", desc: "When someone leaves a review on your listing" },
                  { label: "RentConnect announcements", desc: "Product updates and platform news" },
                  { label: "Trust score changes", desc: "When your Trust Score goes up or down" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                    <div>
                      <div className="text-sm font-medium text-foreground">{item.label}</div>
                      <div className="text-[12px] text-muted-foreground">{item.desc}</div>
                    </div>
                    <button className="w-11 h-6 rounded-full bg-primary relative">
                      <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white shadow" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {tab === "privacy" && (
              <div>
                <h2 className="font-semibold text-foreground mb-5">Privacy settings</h2>
                {[
                  { label: "Show my profile publicly", desc: "Anyone can view your profile and reviews" },
                  { label: "Share analytics with RentConnect", desc: "Help us improve by sharing usage data" },
                  { label: "Allow personalised recommendations", desc: "We use your rental history to suggest items" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-4 border-b border-border last:border-0">
                    <div>
                      <div className="text-sm font-medium text-foreground">{item.label}</div>
                      <div className="text-[12px] text-muted-foreground">{item.desc}</div>
                    </div>
                    <button className="w-11 h-6 rounded-full bg-primary relative">
                      <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white shadow" />
                    </button>
                  </div>
                ))}
                <button className="mt-6 text-sm text-muted-foreground hover:text-foreground underline">Download my data</button>
              </div>
            )}

            {tab === "security" && (
              <div>
                <h2 className="font-semibold text-foreground mb-5">Security</h2>
                <div className="space-y-4 mb-8">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Current password</label>
                    <input type="password" placeholder="••••••••"
                      className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">New password</label>
                    <input type="password" placeholder="Min 8 characters"
                      className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">Confirm new password</label>
                    <input type="password" placeholder="••••••••"
                      className="w-full border border-border bg-background rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <button className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
                    Update password
                  </button>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-red-600 dark:text-red-400 mb-2 flex items-center gap-2"><Trash2 size={15} /> Danger zone</h3>
                  <p className="text-sm text-muted-foreground mb-3">Permanently delete your account and all your data. This cannot be undone.</p>
                  <button className="px-5 py-2.5 text-sm font-semibold text-red-600 border border-red-200 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    Delete account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
