import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/guardian/PageShell";
import { MapPin, Navigation, Users, Radio } from "lucide-react";

export const Route = createFileRoute("/tracking")({
  head: () => ({
    meta: [
      { title: "Live Tracking — GuardianSphere AI" },
      { name: "description", content: "Real-time GPS tracking, live location sharing, and AI risk overlay." },
      { property: "og:title", content: "Live Tracking — GuardianSphere AI" },
      { property: "og:description", content: "See every move on a holographic map." },
    ],
  }),
  component: Tracking,
});

function Tracking() {
  return (
    <PageShell eyebrow="Live · Streaming" title="Live Tracking Grid" subtitle="Continuous GPS uplink with AI risk overlay across the planetary mesh.">
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-strong rounded-2xl p-6 min-h-[600px] relative overflow-hidden">
          <FakeMap />
        </motion.div>
        <div className="flex flex-col gap-4">
          {[
            { name: "Priya S.", status: "Moving", loc: "Bandra → Lower Parel", color: "#00ffb2" },
            { name: "Aisha K.", status: "Stationary", loc: "Powai Lake", color: "#00e5ff" },
            { name: "Meera R.", status: "Alert", loc: "Andheri East", color: "#ff9a3c" },
            { name: "Neha P.", status: "Safe zone", loc: "Home", color: "#6c63ff" },
          ].map((p, i) => (
            <motion.div key={p.name} initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
              className="glass-strong rounded-2xl p-4 flex items-center gap-3 hover:bg-white/10 transition cursor-pointer">
              <div className="w-10 h-10 rounded-full grid place-items-center font-semibold text-sm" style={{ background: `linear-gradient(135deg, ${p.color}, transparent)` }}>
                {p.name[0]}
              </div>
              <div className="flex-1">
                <div className="font-semibold text-sm">{p.name}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{p.loc}</div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${p.color}22`, color: p.color }}>{p.status}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}

function FakeMap() {
  return (
    <div className="absolute inset-4 rounded-xl overflow-hidden" style={{
      background: "radial-gradient(circle at 30% 40%, rgba(0,229,255,0.15), transparent 50%), radial-gradient(circle at 70% 60%, rgba(108,99,255,0.18), transparent 55%), linear-gradient(135deg, #0a1428, #050816)"
    }}>
      {/* Grid */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00e5ff" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Routes */}
      <svg className="absolute inset-0 w-full h-full">
        <path d="M 100 500 Q 300 200 500 300 T 900 150" stroke="#00ffb2" strokeWidth="3" fill="none" strokeDasharray="8 4" style={{ filter: "drop-shadow(0 0 6px #00ffb2)" }}>
          <animate attributeName="stroke-dashoffset" values="0;-24" dur="1.5s" repeatCount="indefinite" />
        </path>
        <path d="M 150 450 Q 350 350 600 400 T 950 250" stroke="#ff3b5c" strokeWidth="2" fill="none" strokeDasharray="5 5" opacity="0.6" style={{ filter: "drop-shadow(0 0 4px #ff3b5c)" }} />
      </svg>

      {/* Pins */}
      {[
        { x: "20%", y: "70%", c: "#00ffb2", l: "START" },
        { x: "80%", y: "20%", c: "#00e5ff", l: "DEST" },
        { x: "50%", y: "45%", c: "#6c63ff", l: "YOU" },
      ].map((p) => (
        <div key={p.l} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: p.x, top: p.y }}>
          <div className="relative">
            <span className="absolute inset-0 rounded-full animate-pulse-ring border-2" style={{ borderColor: p.c }} />
            <div className="w-4 h-4 rounded-full" style={{ background: p.c, boxShadow: `0 0 20px ${p.c}` }} />
          </div>
          <div className="mt-2 text-[10px] font-mono tracking-wider text-center" style={{ color: p.c }}>{p.l}</div>
        </div>
      ))}

      {/* HUD corners */}
      <div className="absolute top-3 left-3 glass rounded-lg px-3 py-1.5 text-[10px] font-mono tracking-widest text-primary flex items-center gap-2"><Radio className="w-3 h-3" /> UPLINK · 5G</div>
      <div className="absolute top-3 right-3 glass rounded-lg px-3 py-1.5 text-[10px] font-mono tracking-widest text-accent">19.0760° N · 72.8777° E</div>
      <div className="absolute bottom-3 left-3 glass rounded-lg px-3 py-1.5 text-[10px] font-mono tracking-widest text-secondary flex items-center gap-2"><Users className="w-3 h-3" /> 4 GUARDIANS</div>
      <div className="absolute bottom-3 right-3 glass rounded-lg px-3 py-1.5 text-[10px] font-mono tracking-widest text-primary flex items-center gap-2"><Navigation className="w-3 h-3" /> HEADING 042°</div>
    </div>
  );
}
