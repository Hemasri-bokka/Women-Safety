import { Link, useRouterState } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { motion } from "framer-motion";
import { TopControlPanel } from "@/components/TopControlPanel";

const links = [
  { to: "/", label: "Home" },
  { to: "/tracking", label: "Live Tracking" },
  { to: "/safe-routes", label: "Safe Routes" },
  { to: "/emergency", label: "Emergency" },
  { to: "/community", label: "Community" },
  { to: "/analytics", label: "Analytics" },
];

export function Navbar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[min(1400px,calc(100%-2rem))]"
    >
      <div className="glass-strong rounded-2xl px-5 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative w-9 h-9 rounded-xl grid place-items-center bg-gradient-to-br from-primary via-secondary to-accent glow-cyan">
            <Shield className="w-5 h-5 text-background" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-sm tracking-wide">GuardianSphere</div>
            <div className="text-[10px] text-primary uppercase tracking-[0.2em]">AI · v3.2</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 glass rounded-full px-1.5 py-1.5">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-4 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-primary glow-cyan"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <TopControlPanel />
      </div>
    </motion.header>
  );
}
