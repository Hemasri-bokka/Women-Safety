import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/guardian/PageShell";
import { Sparkles, Clock, Users, CloudRain, Lightbulb, Car, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/safe-routes")({
  head: () => ({
    meta: [
      { title: "Safe Routes — GuardianSphere AI" },
      { name: "description", content: "AI compares routes on risk, crowd, lighting, weather and traffic." },
      { property: "og:title", content: "Safe Routes — GuardianSphere AI" },
      { property: "og:description", content: "Two routes. One AI recommendation." },
    ],
  }),
  component: SafeRoutes,
});

function SafeRoutes() {
  return (
    <PageShell eyebrow="AI Pathfinding" title="Safe Route Intelligence" subtitle="Two candidate paths analyzed across seven safety dimensions.">
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-strong rounded-2xl p-6 min-h-[560px] relative overflow-hidden">
          <div className="absolute inset-4 rounded-xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0a1428, #050816)" }}>
            <svg className="w-full h-full">
              <defs>
                <pattern id="grid2" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#6c63ff" strokeWidth="0.5" opacity="0.3"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid2)" />
              {/* Route A (Red) */}
              <path d="M 60 480 Q 200 350 300 400 T 550 200 T 800 100" stroke="#ff3b5c" strokeWidth="4" fill="none" style={{ filter: "drop-shadow(0 0 6px #ff3b5c)" }} />
              {/* Route B (Green) */}
              <path d="M 60 480 Q 180 500 350 450 T 600 300 T 800 100" stroke="#00ffb2" strokeWidth="4" fill="none" strokeDasharray="10 4" style={{ filter: "drop-shadow(0 0 8px #00ffb2)" }}>
                <animate attributeName="stroke-dashoffset" values="0;-28" dur="1.5s" repeatCount="indefinite" />
              </path>
              {/* Moving dot */}
              <circle r="6" fill="#00ffb2" style={{ filter: "drop-shadow(0 0 10px #00ffb2)" }}>
                <animateMotion dur="6s" repeatCount="indefinite" path="M 60 480 Q 180 500 350 450 T 600 300 T 800 100" />
              </circle>
            </svg>
            <div className="absolute top-3 left-3 glass rounded-lg px-3 py-1.5 text-[10px] font-mono tracking-widest text-destructive">ROUTE A · RISK</div>
            <div className="absolute top-3 right-3 glass rounded-lg px-3 py-1.5 text-[10px] font-mono tracking-widest text-emerald-glow" style={{ color: "#00ffb2" }}>ROUTE B · RECOMMENDED</div>
          </div>
        </motion.div>

        <div className="space-y-4">
          <RouteCard name="Route A" tone="danger" time="14 min" risk="68%" crowd="Low" weather="Rain" light="Poor" traffic="Heavy" />
          <RouteCard name="Route B" tone="safe" time="18 min" risk="12%" crowd="Med" weather="Clear" light="Excellent" traffic="Light" />
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
            className="glass-strong rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 20%, rgba(0,255,178,0.3), transparent 60%)" }} />
            <div className="relative flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-primary grid place-items-center shrink-0">
                <Sparkles className="w-5 h-5 text-background" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-accent">AI Recommendation</div>
                <div className="font-display font-semibold text-sm mt-1">Take Route B</div>
                <p className="text-xs text-muted-foreground mt-1">4 minutes longer but <span className="text-emerald-glow">83% safer</span>. Better lighting, active police patrol, and lower crowd density detected in real-time.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageShell>
  );
}

function RouteCard({ name, tone, time, risk, crowd, weather, light, traffic }: any) {
  const good = tone === "safe";
  const color = good ? "#00ffb2" : "#ff3b5c";
  return (
    <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="glass-strong rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
          <span className="font-display font-semibold">{name}</span>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${color}22`, color }}>{good ? "SAFE" : "RISK"}</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <Cell icon={<Clock className="w-3 h-3" />} label="Time" value={time} />
        <Cell icon={<ShieldAlert className="w-3 h-3" />} label="Risk" value={risk} accent={color} />
        <Cell icon={<Users className="w-3 h-3" />} label="Crowd" value={crowd} />
        <Cell icon={<CloudRain className="w-3 h-3" />} label="Weather" value={weather} />
        <Cell icon={<Lightbulb className="w-3 h-3" />} label="Light" value={light} />
        <Cell icon={<Car className="w-3 h-3" />} label="Traffic" value={traffic} />
      </div>
    </motion.div>
  );
}

function Cell({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent?: string }) {
  return (
    <div className="glass rounded-lg p-2">
      <div className="flex items-center justify-center gap-1 text-[9px] uppercase tracking-widest text-muted-foreground">{icon}{label}</div>
      <div className="text-xs font-semibold mt-1" style={{ color: accent }}>{value}</div>
    </div>
  );
}
