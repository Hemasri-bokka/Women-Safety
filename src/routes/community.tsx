import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/guardian/PageShell";
import { Lightbulb, AlertTriangle, Construction, Car, MapPinOff } from "lucide-react";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community — GuardianSphere AI" },
      { name: "description", content: "Real-time community safety reports from verified guardians nearby." },
      { property: "og:title", content: "Community — GuardianSphere AI" },
      { property: "og:description", content: "A crowdsourced safety mesh." },
    ],
  }),
  component: Community,
});

const reports = [
  { icon: Lightbulb, tone: "#ffe066", title: "Poor lighting reported", loc: "Linking Road, Bandra", by: "Anaya · 4 min ago", desc: "Several streetlights out along the north strip. Take alternate route.", up: 42 },
  { icon: AlertTriangle, tone: "#ff3b5c", title: "Harassment flagged", loc: "Andheri Metro Exit 3", by: "Verified guardian · 12 min ago", desc: "Group loitering at exit. Police notified. Avoid solo travel after 10pm.", up: 128 },
  { icon: Construction, tone: "#ff9a3c", title: "Roadblock", loc: "SV Road", by: "BMC updates · 22 min ago", desc: "Water pipe repair. Diversion active until 6am tomorrow.", up: 18 },
  { icon: Car, tone: "#00e5ff", title: "Accident cleared", loc: "Sea Link entry", by: "Traffic AI · 34 min ago", desc: "Two-lane accident cleared. Flow normalizing.", up: 9 },
  { icon: MapPinOff, tone: "#a855f7", title: "Unsafe zone escalated", loc: "Aarey backroad", by: "GuardianSphere AI · 1h", desc: "Pattern of incidents detected. Marked Critical until further review.", up: 214 },
];

function Community() {
  return (
    <PageShell eyebrow="Community Mesh" title="Guardian Reports" subtitle="Verified, real-time reports from your local safety network.">
      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="space-y-4">
          {reports.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.article key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
                className="glass-strong rounded-2xl p-5 hover:bg-white/5 transition group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl grid place-items-center shrink-0" style={{ background: `${r.tone}22`, color: r.tone, boxShadow: `0 0 20px ${r.tone}33` }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-semibold">{r.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full glass">↑ {r.up}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{r.loc} · {r.by}</div>
                    <p className="text-sm mt-2 text-foreground/90">{r.desc}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        <aside className="space-y-4">
          <div className="glass-strong rounded-2xl p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary mb-3">Your Impact</div>
            <div className="text-4xl font-display font-bold text-gradient">27</div>
            <div className="text-xs text-muted-foreground">reports submitted · helped 412 guardians</div>
          </div>
          <div className="glass-strong rounded-2xl p-5">
            <div className="text-[10px] uppercase tracking-widest text-primary mb-3">Trending Zones</div>
            {["Andheri East", "Bandra West", "Powai", "Colaba", "Malad"].map((z, i) => (
              <div key={z} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <span className="text-sm">{z}</span>
                <span className="text-xs text-muted-foreground">{[42, 31, 22, 18, 12][i]} reports</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
