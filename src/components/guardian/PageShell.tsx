import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageShell({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="relative min-h-screen w-full pt-28 px-6 pb-16 max-w-[1600px] mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-8">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-[10px] uppercase tracking-[0.3em] text-primary mb-3">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00ffb2", boxShadow: "0 0 8px #00ffb2" }} />
          {eyebrow}
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-gradient">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-2 max-w-2xl">{subtitle}</p>}
      </motion.div>
      {children}
    </div>
  );
}
