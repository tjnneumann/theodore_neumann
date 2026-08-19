"use client";

import { motion } from "motion/react";

export default function Certifications() {
  const safetyBadges = [
    "TWIC Certified",
    "Basic Plus Certified",
    "Competent Person",
    "H2S (Hydrogen Sulfide)",
    "Confined Space Entry",
    "Lockout / Tagout (LOTO)",
    "CPR / First Aid",
    "Hazardous Industrial Protocols",
    "DISA 100% Compliance",
  ];

  return (
    <section id="certifications" className="py-24 bg-[#080d17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Qualifications
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Certifications & Industrial Safety Compliance
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            Adhering to the highest global standards for continuous process optimization, critical project controls, and refinery jobsite safety.
          </p>
        </div>

        {/* 2-Column Grid: Professional Certs & Safety Credentials */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Professional Certifications (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/5 space-y-6 shadow-xl shadow-black/40"
          >
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <span className="text-xl p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                📜
              </span>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Professional Certifications
                </h3>
                <span className="text-xs text-slate-400">
                  Process Management & Technical Credentials
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Cert 1 */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white">Six Sigma (Green Belt)</h4>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                    Certified
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  DMAIC process optimization, defect reduction, root cause problem-solving, and continuous productivity enhancement.
                </p>
              </div>

              {/* Cert 2 */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white">Primavera P6 Enterprise Scheduler</h4>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                    Certified
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Enterprise capital project baseline scheduling, critical path method (CPM), resource leveling, and outage duration control.
                </p>
              </div>

              {/* Cert 3 */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-white">Pipeline Maintenance (OQ)</h4>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/25">
                    Operator Qualified
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Operator Qualified Personnel standard for oil & gas pipeline integrity, maintenance inspection, and regulatory compliance.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Safety & Compliance (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-white/5 space-y-6 shadow-xl shadow-black/40 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <span className="text-xl p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  🛡️
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Industrial Safety Credentials
                  </h3>
                  <span className="text-xs text-slate-400">
                    Refinery & Hazardous Environment Standards
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Maintains full regulatory, site-access, and safety compliance across heavy industrial facilities, offshore platforms, and hazardous manufacturing zones.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {safetyBadges.map((badge) => (
                  <div
                    key={badge}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 text-[11px] text-slate-400">
              ✓ Active TWIC and refinery entry security clearance for immediate site mobilization.
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
