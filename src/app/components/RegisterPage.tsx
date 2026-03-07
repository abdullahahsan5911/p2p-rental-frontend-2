import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Eye, EyeOff, Tent, CheckCircle2 } from "lucide-react";

const PERKS = [
  "Free to browse 42,000+ verified listings",
  "Earn a Trust Score and unlock better deals",
  "List your items and start earning from day one",
];

export function RegisterPage() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password) { setError("Please fill in all fields."); return; }
    if (!agree) { setError("You must agree to the terms to continue."); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — info */}
        <div className="hidden lg:block">
          <div className="flex items-center gap-2 mb-8">
            <span className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <Tent size={18} className="text-white" />
            </span>
            <span className="text-xl font-bold text-foreground">Rent<span className="text-primary">Connect</span></span>
          </div>
          <h1 className="text-[2.5rem] font-bold text-foreground leading-tight mb-4">
            Join 120,000 people<br /><span className="text-primary">renting smarter.</span>
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Whether you're looking to save money by renting instead of buying, or earn extra income from things you already own — RentConnect makes it simple and safe.
          </p>
          <ul className="space-y-3">
            {PERKS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-muted-foreground">
                <CheckCircle2 size={16} className="text-primary shrink-0" /> {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Right — form */}
        <div>
          <div className="rounded-2xl border border-border bg-card p-8">
            <h2 className="text-[1.4rem] font-bold text-foreground mb-1">Create your account</h2>
            <p className="text-sm text-muted-foreground mb-6">It's free — no credit card required.</p>

            {error && (
              <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/40 text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">First Name</label>
                  <input value={firstName} onChange={(e) => setFirstName(e.target.value)} required placeholder="Jordan"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Last Name</label>
                  <input value={lastName} onChange={(e) => setLastName(e.target.value)} required placeholder="Davis"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Min. 8 characters"
                    className="w-full px-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-primary transition-colors pr-10" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-border text-primary accent-primary" />
                <span className="text-sm text-muted-foreground">
                  I agree to the{" "}
                  <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
                  {" "}and{" "}
                  <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                </span>
              </label>
              <button type="submit"
                className="w-full py-3 rounded-lg bg-primary text-white font-medium hover:bg-[#059669] transition-colors text-sm">
                Create Account
              </button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center"><span className="px-3 bg-card text-xs text-muted-foreground">or sign up with</span></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Google", "Apple"].map((provider) => (
                <button key={provider} className="flex items-center justify-center gap-2 py-2.5 rounded-lg border border-border bg-background text-sm font-medium text-foreground hover:bg-accent transition-colors">
                  {provider}
                </button>
              ))}
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
