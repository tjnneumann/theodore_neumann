"use client";

import { motion } from "motion/react";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-[#070b14] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Education
          </h2>
        </div>

        {/* Education Highlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all max-w-4xl shadow-xl shadow-black/40"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 flex items-center justify-center text-orange-400 text-2xl font-bold">
                🎓
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Syracuse University
                </h3>
                <p className="text-sm font-semibold text-emerald-400">
                  Bachelor of Science (B.S.) in Business
                </p>
              </div>
            </div>
            <div className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
              2002 – 2006
            </div>
          </div>

          <div className="pt-6 space-y-2 text-sm text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">Field of Study:</span>
              <span className="text-slate-200">Business, Management, Marketing, and Related Support Services</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              Established core foundations in corporate financial modeling, organizational behavior, marketing strategy, and quantitative decision analysis.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
