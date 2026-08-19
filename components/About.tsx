"use client";

import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#080d17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Executive Profile
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Strategic Leadership & Industrial Reliability
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
            Bridging senior executive boardroom strategy with hands-on mechanical and diagnostic field expertise to maximize uptime, mitigate catastrophic equipment failures, and drive sustained P&L profitability.
          </p>
        </div>

        {/* 2-Column Split Executive Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Pillar 1: Strategic Leadership & Business Growth */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Executive Strategy & P&L Expansion
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                As a founder and chief executive, I build scalable business models that accelerate revenue, expand gross margins, and fortify bottom-line health. My approach centers on high-impact operational accountability, strategic client acquisition, and cultivating high-trust engineering cultures.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                From negotiating multi-million dollar master service agreements to integrating specialized technologies and optimizing supply chain logistics, I deliver predictable, compounding value across complex market cycles.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-slate-400 font-medium">Core Approach</span>
                <p className="font-semibold text-slate-200">Lean DMAIC & Value Creation</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-400 font-medium">Governance Scope</span>
                <p className="font-semibold text-slate-200">Multi-Million P&L Portfolios</p>
              </div>
            </div>
          </motion.div>

          {/* Pillar 2: Industrial Reliability & Diagnostics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Rotating Equipment & Condition Monitoring
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Decades of specialized engineering leadership in vibration analysis, machinery protection hardware, and diagnostic software. Deep domain mastery covering gas & steam turbines, centrifugal compressors, reciprocating equipment, and balance of plant assets.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                Trusted by leading operators across power generation, refining, petrochemical, oil & gas, and industrial manufacturing plants worldwide to prevent unforced outages and execute high-speed turnarounds.
              </p>
            </div>

            {/* Global Execution Footprint Banner */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 flex items-start gap-3">
              <span className="text-xl">🌐</span>
              <div className="text-xs">
                <span className="font-semibold text-slate-200 block">
                  International Mobilization Footprint
                </span>
                <span className="text-slate-400">
                  Extensive project leadership and field execution across North America, Latin America, Europe, Ireland, and Canada.
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
