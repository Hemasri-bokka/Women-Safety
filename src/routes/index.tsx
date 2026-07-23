import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ClientOnly } from "@/components/guardian/ClientOnly";
import { LeftPanel, RightPanel, BottomPanel, AlertsStack, AIAssistant, RiskLegend } from "@/components/guardian/Panels";

const Earth3D = lazy(() => import("@/components/guardian/Earth3D").then((m) => ({ default: m.Earth3D })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GuardianSphere AI — Command Center" },
      { name: "description", content: "Immersive 3D command center for real-time women's safety intelligence." },
      { property: "og:title", content: "GuardianSphere AI — Command Center" },
      { property: "og:description", content: "A holographic AI safety operating system." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen w-full pt-24 px-6 pb-40">
      {/* Full-bleed Earth */}
      <div className="earth-scene absolute inset-0 z-0 transition-opacity duration-300">
        <ClientOnly fallback={<EarthFallback />}>
          <Suspense fallback={<EarthFallback />}>
            <Earth3D />
          </Suspense>
        </ClientOnly>
        {/* Vignette */}
        <div className="dark-vignette absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(5,8,22,0.85) 100%)" }} />
      </div>

      {/* HUD title */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative z-10 text-center mb-8 pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-primary mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulse" style={{ background: "#00ffb2" }} />
          Global Grid · Online
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-gradient tracking-tight">
          GuardianSphere AI
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
          Real-time planetary intelligence protecting <span className="text-primary">2.4M</span> lives across <span className="text-secondary">142</span> cities.
        </p>
      </motion.div>

      {/* Floating panels */}
      <div className="relative z-10 flex justify-between items-start gap-6 max-w-[1600px] mx-auto pointer-events-none">
        <LeftPanel />
        <div className="flex-1 min-h-[500px]" />
        <RightPanel />
      </div>

      <AlertsStack />
      <RiskLegend />
      <BottomPanel />
      <ClientOnly><AIAssistant /></ClientOnly>
    </div>
  );
}

function EarthFallback() {
  return (
    <div className="w-full h-full grid place-items-center">
      <div className="w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 blur-3xl animate-pulse" />
    </div>
  );
}
