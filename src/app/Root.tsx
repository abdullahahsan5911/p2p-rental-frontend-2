import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";

export function Root() {
  return (
    <div style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Outlet />
    </div>
  );
}
