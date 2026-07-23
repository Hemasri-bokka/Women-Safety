import { motion } from "framer-motion";
import {
  Cloud, Droplets, Wind, Eye, Signal, Battery, Clock,
  Phone, Building2, Shield, MapPin, Navigation, Gauge, Sparkles, AlertTriangle,
} from "lucide-react";
import { useEffect, useState } from "react";

export function LeftPanel() {
  const [score, setScore] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setScore(87), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.aside
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="hidden lg:flex flex-col gap-4 w-[280px] pointer-events-auto"
    >
      <div className="glass-strong rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary">Safety Score</div>
            <div className="text-xs text-muted-foreground mt-0.5">Real-time AI index</div>
          </div>
          <Shield className="w-4 h-4 text-primary" />
        </div>
        <SafetyGauge value={score} />
        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-emerald-glow">● Secure</span>
          <span className="text-muted-foreground">Updated 2s ago</span>
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[10px] uppercase tracking-[0.2em] text-primary">Environment</div>
          <Cloud className="w-4 h-4 text-primary" />
        </div>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-4xl font-display font-bold text-gradient">24°</span>
          <span className="text-xs text-muted-foreground">Partly cloudy</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <Stat icon={<Droplets className="w-3 h-3" />} value="42%" label="Rain" />
          <Stat icon={<Wind className="w-3 h-3" />} value="12" label="km/h" />
          <Stat icon={<Eye className="w-3 h-3" />} value="9km" label="Vis" />
        </div>
      </div>

      <div className="glass-strong rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <LiveClock />
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="flex items-center gap-1 text-emerald-glow"><Signal className="w-3 h-3" />5G</span>
            <span className="flex items-center gap-1 text-primary"><Battery className="w-3 h-3" />92%</span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="glass rounded-xl p-2">
      <div className="flex justify-center text-primary mb-1">{icon}</div>
      <div className="text-sm font-semibold">{value}</div>
      <div className="text-[10px] text-muted-foreground">{label}</div>
    </div>
  );
}

function LiveClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className="text-xs">
      <span className="font-mono font-semibold">{now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
      <span className="text-muted-foreground ml-1.5">{now.toLocaleDateString([], { month: "short", day: "numeric" })}</span>
    </div>
  );
}

function SafetyGauge({ value }: { value: number }) {
  const r = 46;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative w-full aspect-square max-w-[180px] mx-auto">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00e5ff" />
            <stop offset="60%" stopColor="#6c63ff" />
            <stop offset="100%" stopColor="#00ffb2" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
        <motion.circle
          cx="60" cy="60" r={r} stroke="url(#g1)" strokeWidth="6" fill="none"
          strokeLinecap="round" strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          style={{ filter: "drop-shadow(0 0 8px rgba(0,229,255,0.6))" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-4xl font-display font-bold text-gradient">
            {value}
          </motion.div>
          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">of 100</div>
        </div>
      </div>
    </div>
  );
}

export function RightPanel() {
  return (
    <motion.aside
      initial={{ x: 60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="hidden lg:flex flex-col gap-4 w-[280px] pointer-events-auto"
    >
      <SOSButton />
      <div className="glass-strong rounded-2xl p-5">
        <div className="text-[10px] uppercase tracking-[0.2em] text-primary mb-4">Emergency Network</div>
        <div className="space-y-2.5">
          <EmergencyRow icon={<Shield className="w-3.5 h-3.5" />} name="Mumbai Police HQ" dist="0.8 km" color="cyan" />
          <EmergencyRow icon={<Building2 className="w-3.5 h-3.5" />} name="City Hospital" dist="1.2 km" color="emerald" />
          <EmergencyRow icon={<MapPin className="w-3.5 h-3.5" />} name="Safe Zone α" dist="0.4 km" color="violet" />
          <EmergencyRow icon={<Phone className="w-3.5 h-3.5" />} name="Trusted Contact" dist="Live" color="cyan" />
        </div>
      </div>
    </motion.aside>
  );
}

function SOSButton() {
  return (
    <button className="relative glass-strong rounded-2xl p-5 group overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at center, rgba(255,59,92,0.4), transparent 70%)" }} />
      <div className="relative flex items-center gap-4">
        <div className="relative w-16 h-16 shrink-0">
          <span className="absolute inset-0 rounded-full border-2 border-destructive animate-pulse-ring" />
          <span className="absolute inset-0 rounded-full border-2 border-destructive animate-pulse-ring" style={{ animationDelay: "1s" }} />
          <div className="relative w-full h-full rounded-full bg-gradient-to-br from-destructive to-red-700 grid place-items-center glow-danger group-hover:scale-105 transition">
            <span className="font-display font-bold text-lg text-white">SOS</span>
          </div>
        </div>
        <div className="text-left">
          <div className="font-display font-semibold text-sm">Panic Trigger</div>
          <div className="text-xs text-muted-foreground">Hold 3s to broadcast</div>
        </div>
      </div>
    </button>
  );
}

function EmergencyRow({ icon, name, dist, color }: { icon: React.ReactNode; name: string; dist: string; color: string }) {
  const c = color === "emerald" ? "text-emerald-glow" : color === "violet" ? "text-secondary" : "text-primary";
  return (
    <div className="flex items-center justify-between glass rounded-xl p-2.5 hover:bg-white/10 transition cursor-pointer group">
      <div className="flex items-center gap-2.5">
        <span className={`w-8 h-8 rounded-lg grid place-items-center glass ${c}`}>{icon}</span>
        <div>
          <div className="text-xs font-medium">{name}</div>
          <div className="text-[10px] text-muted-foreground">{dist}</div>
        </div>
      </div>
      <Phone className="w-3.5 h-3.5 text-primary opacity-0 group-hover:opacity-100 transition" />
    </div>
  );
}

export function BottomPanel() {
  return (
    <motion.div
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, delay: 0.4 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-[min(1000px,calc(100%-2rem))] pointer-events-auto"
    >
      <div className="glass-strong rounded-2xl p-4 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-3 min-w-[220px]">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary grid place-items-center glow-cyan">
            <Navigation className="w-5 h-5 text-background" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-primary">Destination</div>
            <div className="font-display font-semibold text-sm">Bandra West → Lower Parel</div>
          </div>
        </div>
        <div className="h-8 w-px bg-border" />
        <MetricPill label="ETA" value="18 min" />
        <MetricPill label="Distance" value="9.4 km" />
        <MetricPill label="Speed" value="42 km/h" icon={<Gauge className="w-3 h-3" />} />
        <div className="h-8 w-px bg-border hidden md:block" />
        <div className="flex-1 min-w-[200px] flex items-center gap-2 glass rounded-xl px-3 py-2">
          <Sparkles className="w-4 h-4 text-accent shrink-0" />
          <div>
            <div className="text-[10px] uppercase tracking-widest text-accent">AI Recommendation</div>
            <div className="text-xs">Route B is <span className="text-emerald-glow font-semibold">23% safer</span> — well-lit, high police density.</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MetricPill({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="glass rounded-xl px-3 py-2 min-w-[80px]">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-1">{icon}{label}</div>
      <div className="font-display font-semibold text-sm">{value}</div>
    </div>
  );
}

export function AlertsStack() {
  const alerts = [
    { icon: "⚠", text: "Heavy crowd detected on MG Road", color: "text-yellow-300" },
    { icon: "🚨", text: "Poorly lit street 300m ahead", color: "text-destructive" },
    { icon: "🌧", text: "Light rain expected in 25 min", color: "text-primary" },
    { icon: "🚓", text: "Police patrol nearby — 120m", color: "text-emerald-glow" },
  ];
  return (
    <div className="fixed top-24 right-6 z-30 flex flex-col gap-2 w-[300px] pointer-events-auto hidden xl:flex">
      {alerts.map((a, i) => (
        <motion.div
          key={i}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
          className="glass-strong rounded-xl px-3 py-2.5 flex items-center gap-2.5"
        >
          <span className="text-lg">{a.icon}</span>
          <span className={`text-xs ${a.color}`}>{a.text}</span>
        </motion.div>
      ))}
    </div>
  );
}

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-32 right-6 z-40 w-16 h-16 rounded-full grid place-items-center bg-gradient-to-br from-primary via-secondary to-accent glow-violet group"
      >
        <span className="absolute inset-0 rounded-full animate-pulse-ring border-2 border-primary" />
        <Sparkles className="w-6 h-6 text-background relative animate-float-slow" />
      </motion.button>

      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="fixed bottom-52 right-6 z-40 w-[340px] glass-strong rounded-2xl p-4"
        >
          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary grid place-items-center">
              <Sparkles className="w-4 h-4 text-background" />
            </div>
            <div>
              <div className="font-display font-semibold text-sm">Aura AI</div>
              <div className="text-[10px] text-emerald-glow flex items-center gap-1">● Listening</div>
            </div>
          </div>
          <div className="space-y-2 mb-3 max-h-[240px] overflow-y-auto">
            <div className="glass rounded-xl p-3 text-xs">Hi Priya. Your current zone is <span className="text-emerald-glow font-semibold">safe</span>. Shall I plan your route home?</div>
            <div className="glass rounded-xl p-3 text-xs ml-8 bg-primary/10">Yes, and share ETA with mom.</div>
            <div className="glass rounded-xl p-3 text-xs">Route B selected. ETA shared with <span className="text-primary">Mom</span>. I'm tracking you in real-time.</div>
          </div>
          <div className="flex items-center gap-2 glass rounded-xl px-3 py-2">
            <div className="flex gap-0.5 items-end h-4">
              {[3, 6, 4, 8, 5, 7, 3].map((h, i) => (
                <span key={i} className="w-0.5 bg-primary rounded animate-pulse" style={{ height: `${h * 2}px`, animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
            <input placeholder="Ask Aura anything…" className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground" />
          </div>
        </motion.div>
      )}
    </>
  );
}

export function RiskLegend() {
  const levels = [
    { c: "#00ffb2", l: "Safe" },
    { c: "#ffe066", l: "Moderate" },
    { c: "#ff9a3c", l: "Risk" },
    { c: "#ff3b5c", l: "Danger" },
    { c: "#a855f7", l: "Critical" },
  ];
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9 }}
      className="hidden lg:flex fixed bottom-32 left-6 z-30 glass-strong rounded-2xl p-3 flex-col gap-2"
    >
      <div className="text-[10px] uppercase tracking-widest text-primary flex items-center gap-1"><AlertTriangle className="w-3 h-3" />Risk Heatmap</div>
      {levels.map((l) => (
        <div key={l.l} className="flex items-center gap-2 text-xs">
          <span className="w-3 h-3 rounded-full" style={{ background: l.c, boxShadow: `0 0 10px ${l.c}` }} />
          <span className="text-muted-foreground">{l.l}</span>
        </div>
      ))}
    </motion.div>
  );
}
