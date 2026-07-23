import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/guardian/PageShell";
import { useState } from "react";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — GuardianSphere AI" },
      { name: "description", content: "Privacy, location sharing, notifications, theme and language controls." },
      { property: "og:title", content: "Settings — GuardianSphere AI" },
      { property: "og:description", content: "Tune your guardian." },
    ],
  }),
  component: Settings,
});

const groups = [
  { title: "Privacy", items: [{ l: "Anonymous mode", d: "Hide identity from community reports", v: false }, { l: "End-to-end encryption", d: "Encrypt all traces", v: true }] },
  { title: "Location Sharing", items: [{ l: "Live location to trusted", d: "Continuous stream to 3 contacts", v: true }, { l: "Passive check-ins", d: "Every 15 minutes", v: true }] },
  { title: "Emergency Contacts", items: [{ l: "Auto-dial on SOS", d: "Ring top contact within 2s", v: true }, { l: "Broadcast to network", d: "All 5 contacts simultaneously", v: false }] },
  { title: "Notifications", items: [{ l: "AI risk alerts", d: "Predictive warnings", v: true }, { l: "Community reports", d: "Reports within 500m", v: true }, { l: "Weather", d: "Storm & visibility", v: false }] },
];

function Settings() {
  return (
    <PageShell eyebrow="Preferences" title="Guardian Settings" subtitle="Every toggle tuned for your peace of mind.">
      <div className="grid md:grid-cols-2 gap-5">
        {groups.map((g, i) => (
          <motion.section key={g.title} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.1 }}
            className="glass-strong rounded-2xl p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary mb-4">{g.title}</div>
            <div className="space-y-3">
              {g.items.map((it) => <ToggleRow key={it.l} label={it.l} desc={it.d} initial={it.v} />)}
            </div>
          </motion.section>
        ))}
        <motion.section initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
          className="glass-strong rounded-2xl p-5 md:col-span-2">
          <div className="text-[10px] uppercase tracking-widest text-primary mb-4">Theme & Language</div>
          <div className="flex flex-wrap gap-3">
            {["Aurora (default)", "Midnight", "Solstice"].map((t, i) => (
              <button key={t} className={`glass rounded-xl px-4 py-2 text-xs ${i === 0 ? "ring-1 ring-primary glow-cyan" : "hover:bg-white/10"}`}>{t}</button>
            ))}
            <div className="w-px bg-border mx-2" />
            {["English", "हिन्दी", "Español", "日本語"].map((l) => (
              <button key={l} className="glass rounded-xl px-4 py-2 text-xs hover:bg-white/10">{l}</button>
            ))}
          </div>
        </motion.section>
      </div>
    </PageShell>
  );
}

function ToggleRow({ label, desc, initial }: { label: string; desc: string; initial: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <div className="flex items-center justify-between glass rounded-xl p-3">
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-[11px] text-muted-foreground">{desc}</div>
      </div>
      <button onClick={() => setOn(!on)}
        className={`relative w-11 h-6 rounded-full transition ${on ? "bg-primary glow-cyan" : "bg-white/10"}`}>
        <motion.span layout className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-lg"
          animate={{ left: on ? 22 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }} />
      </button>
    </div>
  );
}
