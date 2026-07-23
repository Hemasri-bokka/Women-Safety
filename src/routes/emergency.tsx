import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/guardian/PageShell";
import { Phone, MapPin, Shield, Building2, Mic } from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/emergency")({
  head: () => ({
    meta: [
      { title: "Emergency SOS — GuardianSphere AI" },
      { name: "description", content: "Broadcast panic signal to police, hospitals, and trusted network in one tap." },
      { property: "og:title", content: "Emergency SOS — GuardianSphere AI" },
      { property: "og:description", content: "The fastest way to reach help." },
    ],
  }),
  component: Emergency,
});

function Emergency() {
  const [c, setC] = useState(10);
  useEffect(() => {
    const i = setInterval(() => setC((v) => (v > 0 ? v - 1 : 10)), 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <PageShell eyebrow="Panic Protocol" title="Emergency Broadcast" subtitle="One tap. Every guardian notified within 2 seconds.">
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-strong rounded-2xl p-10 grid place-items-center min-h-[500px]">
          <div className="relative">
            <span className="absolute inset-0 rounded-full animate-pulse-ring border-4 border-destructive" />
            <span className="absolute inset-0 rounded-full animate-pulse-ring border-4 border-destructive" style={{ animationDelay: "0.7s" }} />
            <span className="absolute inset-0 rounded-full animate-pulse-ring border-4 border-destructive" style={{ animationDelay: "1.4s" }} />
            <button className="relative w-56 h-56 rounded-full bg-gradient-to-br from-destructive via-red-600 to-red-800 grid place-items-center glow-danger hover:scale-105 transition">
              <div className="text-center">
                <div className="font-display font-bold text-6xl text-white">SOS</div>
                <div className="text-xs uppercase tracking-widest text-white/80 mt-2">Broadcasting in {c}s</div>
              </div>
            </button>
          </div>
          <div className="mt-8 glass rounded-xl px-4 py-2.5 flex items-center gap-3">
            <div className="flex gap-0.5 items-end h-5">
              {[3, 8, 5, 10, 6, 9, 4, 7, 5].map((h, i) => (
                <span key={i} className="w-1 bg-destructive rounded animate-pulse" style={{ height: `${h * 2}px`, animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
            <div className="text-xs"><Mic className="w-3 h-3 inline mr-1 text-destructive" />Recording audio evidence…</div>
          </div>
        </motion.div>

        <div className="space-y-4">
          <div className="glass-strong rounded-2xl p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary mb-3">Live Location Beacon</div>
            <div className="glass rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-glow" style={{ color: "#00ffb2" }}>
                <MapPin className="w-3.5 h-3.5" /> 19.0760° N · 72.8777° E
              </div>
              <div className="text-xs text-muted-foreground mt-1">Bandra West, Mumbai · ±3m accuracy</div>
            </div>
          </div>

          <div className="glass-strong rounded-2xl p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary mb-3">Notified Guardians</div>
            <div className="space-y-2">
              {[
                { i: <Shield className="w-4 h-4" />, n: "Mumbai Police · Control", s: "Acknowledged · 2s", c: "#00ffb2" },
                { i: <Building2 className="w-4 h-4" />, n: "Lilavati Hospital", s: "Dispatched · ETA 8m", c: "#00e5ff" },
                { i: <Phone className="w-4 h-4" />, n: "Mom (Trusted)", s: "Ringing…", c: "#6c63ff" },
                { i: <Phone className="w-4 h-4" />, n: "Rahul (Brother)", s: "Ringing…", c: "#6c63ff" },
              ].map((r, i) => (
                <motion.div key={i} initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
                  className="glass rounded-xl p-3 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg grid place-items-center" style={{ background: `${r.c}22`, color: r.c }}>{r.i}</span>
                  <div className="flex-1">
                    <div className="text-xs font-semibold">{r.n}</div>
                    <div className="text-[10px] text-muted-foreground">{r.s}</div>
                  </div>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: r.c, boxShadow: `0 0 8px ${r.c}` }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
