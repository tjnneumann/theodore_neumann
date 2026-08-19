"use client";

import { useState } from "react";
import { motion } from "motion/react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("joe.neumann@tremorvibration.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 bg-[#080c14] relative border-t border-slate-900">
      {/* Background glow accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16 max-w-3xl">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Direct Connection
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Let's Discuss Strategic Opportunities & Outage Support
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            Reach out directly for executive board advisory, condition monitoring consulting, emergency field services, or industrial partnerships.
          </p>
        </div>

        {/* Contact Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Email Card (with interactive copy + mailto) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-xl shadow-black/40"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-lg">
                ✉️
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Direct Email
              </span>
              <a
                href="mailto:joe.neumann@tremorvibration.com"
                className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors break-all block"
              >
                joe.neumann@tremorvibration.com
              </a>
            </div>

            <button
              onClick={handleCopyEmail}
              className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 transition-all flex items-center justify-center gap-1.5"
            >
              {copied ? (
                <>
                  <span className="text-emerald-400">✓</span>
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Direct Phone */}
          <motion.a
            href="tel:3615549544"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-xl shadow-black/40"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-lg">
                📞
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Direct Phone
              </span>
              <span className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors block">
                361-554-9544
              </span>
            </div>

            <div className="w-full py-2 px-3 rounded-lg bg-slate-900 group-hover:bg-cyan-950/40 border border-slate-700 text-xs font-semibold text-slate-300 text-center transition-all">
              Call Now
            </div>
          </motion.a>

          {/* LinkedIn Profile */}
          <motion.a
            href="https://www.linkedin.com/in/theodoreneumann/"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-xl shadow-black/40"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-lg">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 0 0 1.6-1.6 1.6 1.6 0 0 0-1.6-1.6 1.6 1.6 0 0 0-1.6 1.6 1.6 1.6 0 0 0 1.6 1.6m1.4 9.74v-8.37H5.06v8.37h2.8z"/>
                </svg>
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                LinkedIn Network
              </span>
              <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors block">
                linkedin.com/in/theodoreneumann
              </span>
            </div>

            <div className="w-full py-2 px-3 rounded-lg bg-slate-900 group-hover:bg-blue-950/40 border border-slate-700 text-xs font-semibold text-slate-300 text-center transition-all">
              Connect on LinkedIn ↗
            </div>
          </motion.a>

          {/* GitHub & Company Hub */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-emerald-500/40 transition-all flex flex-col justify-between space-y-4 group shadow-xl shadow-black/40"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 text-lg">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              </div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                GitHub & Company
              </span>
              <a
                href="https://github.com/tjnneumann"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-white hover:text-purple-400 transition-colors block"
              >
                github.com/tjnneumann
              </a>
            </div>

            <div className="flex gap-2">
              <a
                href="https://github.com/tjnneumann"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 text-center transition-all"
              >
                GitHub ↗
              </a>
              <a
                href="https://tremorvibration.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 text-center transition-all"
              >
                Tremor ↗
              </a>
            </div>
          </motion.div>

        </div>

        {/* Global Operations Disclaimer Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 text-base">📍</span>
            <span>Corporate Base: La Porte, Texas · Mobilizing for projects across North America and Latin America.</span>
          </div>
          <a
            href="/Theodore_Neumann_Resume.pdf"
            target="_blank"
            download="Theodore_Neumann_Resume.pdf"
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors shrink-0"
          >
            <span>Download Official Resume (PDF)</span>
            <span>↓</span>
          </a>
        </div>

      </div>
    </section>
  );
}
