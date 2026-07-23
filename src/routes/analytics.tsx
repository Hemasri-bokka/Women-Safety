import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PageShell } from "@/components/guardian/PageShell";
import { AreaChart, Area, LineChart, Line, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — GuardianSphere AI" },
      { name: "description", content: "Safety trends, risk history, crowd predictions and weather timelines." },
      { property: "og:title", content: "Analytics — GuardianSphere AI" },
      { property: "og:description", content: "See patterns before they happen." },
    ],
  }),
  component: Analytics,
});

const trend = Array.from({ length: 14 }, (_, i) => ({ d: `D${i + 1}`, score: 70 + Math.round(Math.sin(i / 2) * 8 + Math.random() * 10) }));
const travel = Array.from({ length: 7 }, (_, i) => ({ d: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], km: Math.round(8 + Math.random() * 20) }));
const crowd = Array.from({ length: 12 }, (_, i) => ({ h: `${i * 2}h`, v: Math.round(30 + Math.sin(i / 2) * 25 + Math.random() * 20) }));
const radar = [
  { k: "Lighting", v: 82 }, { k: "Police", v: 75 }, { k: "Crowd", v: 68 }, { k: "Weather", v: 90 }, { k: "Traffic", v: 60 }, { k: "History", v: 78 },
];

function Analytics() {
  return (
    <PageShell eyebrow="Intelligence" title="Analytics Command" subtitle="Predictive safety models built on 9.2B data points.">
      <div className="grid lg:grid-cols-3 gap-5">
        <StatCard label="Avg Safety Score" value="86" change="+4.2" />
        <StatCard label="Alerts Prevented" value="1,247" change="+12%" />
        <StatCard label="Response Time" value="1.8s" change="-0.3s" />

        <ChartCard title="Safety Score · 14-day trend" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00e5ff" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#00e5ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="d" stroke="rgba(255,255,255,0.4)" fontSize={10} />
              <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} />
              <Tooltip contentStyle={{ background: "rgba(10,14,30,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="score" stroke="#00e5ff" strokeWidth={2} fill="url(#a1)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Risk Radar">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radar}>
              <PolarGrid stroke="rgba(255,255,255,0.15)" />
              <PolarAngleAxis dataKey="k" tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 10 }} />
              <Radar dataKey="v" stroke="#6c63ff" fill="#6c63ff" fillOpacity={0.35} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Weekly Travel · km">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={travel}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="d" stroke="rgba(255,255,255,0.4)" fontSize={10} />
              <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} />
              <Tooltip contentStyle={{ background: "rgba(10,14,30,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="km" fill="#00ffb2" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Crowd Prediction · Today" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={crowd}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="h" stroke="rgba(255,255,255,0.4)" fontSize={10} />
              <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} />
              <Tooltip contentStyle={{ background: "rgba(10,14,30,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="v" stroke="#ff9a3c" strokeWidth={2.5} dot={{ fill: "#ff9a3c", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </PageShell>
  );
}

function StatCard({ label, value, change }: { label: string; value: string; change: string }) {
  const up = change.startsWith("+");
  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-strong rounded-2xl p-5">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="text-4xl font-display font-bold text-gradient mt-1">{value}</div>
      <div className={`text-xs mt-1 ${up ? "text-emerald-glow" : "text-primary"}`} style={{ color: up ? "#00ffb2" : "#00e5ff" }}>{change} vs last week</div>
    </motion.div>
  );
}

function ChartCard({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={`glass-strong rounded-2xl p-5 ${className}`}>
      <div className="text-[10px] uppercase tracking-widest text-primary mb-3">{title}</div>
      {children}
    </motion.div>
  );
}
