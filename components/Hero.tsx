"use client";

import { motion } from "motion/react";

export default function Hero() {
  const stats = [
    { value: "11+", label: "Years as Founder & CEO", subtext: "Tremor Vibration Services, LLC" },
    { value: "$31.6M+", label: "Enterprise Programs Scaled", subtext: "Global Service & Outage Operations" },
    { value: "24/7/365", label: "Industrial Field Scope", subtext: "Critical Machinery Reliability" },
    { value: "130%", label: "Peak Project ROI", subtext: "Bently Nevada & Process Optimization" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[92dvh] flex items-center pt-28 pb-16 bg-gradient-to-b from-[#0a0f1d] via-[#070b14] to-[#080c14] overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glow accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[250px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status indicator badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Chief Executive Officer · Tremor Vibration Services, LLC</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                Theodore Neumann
              </h1>
              <p className="text-lg sm:text-xl font-medium text-emerald-400">
                Business Strategist · Industrial Operations Leader · Vibration Diagnostics SME
              </p>
            </div>

            {/* Executive Bio */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Transformational executive with over two decades of leadership in rotating equipment condition monitoring, global industrial field services, and P&L optimization. Driving multi-million dollar program growth and high-performance engineering teams across North America and Latin America.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold text-sm transition-all shadow-md shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get In Touch
              </a>

              <a
                href="/Theodore_Neumann_Resume.pdf"
                target="_blank"
                download="Theodore_Neumann_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all hover:border-slate-500"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume (PDF)
              </a>

              <a
                href="https://www.linkedin.com/in/theodoreneumann/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all hover:border-slate-500"
                aria-label="LinkedIn Profile"
              >
                <svg className="w-4 h-4 fill-current text-emerald-400" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6 1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6m1.4 9.74v-8.37H5.06v8.37h2.8z"/>
                </svg>
                LinkedIn
              </a>

              <a
                href="https://tremorvibration.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition-all hover:border-slate-500"
              >
                <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Tremor Vibration
              </a>
            </div>

            {/* Quick Metadata */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-4 text-xs text-slate-400 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-400">📍</span>
                <span>La Porte, Texas, United States</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-400">✉️</span>
                <a href="mailto:joe.neumann@tremorvibration.com" className="hover:text-emerald-400 transition-colors">
                  joe.neumann@tremorvibration.com
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-400">📞</span>
                <a href="tel:3615549544" className="hover:text-emerald-400 transition-colors">
                  361-554-9544
                </a>
              </div>
            </div>
          </motion.div>

          {/* Metric Bento Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6 shadow-2xl shadow-black/60 relative overflow-hidden border border-emerald-500/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
              
              <div className="border-b border-slate-800 pb-4">
                <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold block">
                  Proven Industrial Track Record
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  Executive Impact & Scope
                </h3>
              </div>

              {/* 2x2 Metric Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/30 transition-all group"
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-emerald-400 group-hover:scale-105 transition-transform">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-200 mt-1">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-tight">
                      {stat.subtext}
                    </div>
                  </div>
                ))}
              </div>

              {/* Core Execution Pillars */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                  Core Specializations
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Condition Monitoring",
                    "Rotating Machinery",
                    "P&L Leadership",
                    "Six Sigma DMAIC",
                    "Turnaround Operations",
                    "Bently Nevada Systems",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
