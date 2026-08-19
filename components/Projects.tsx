"use client";

import { motion } from "motion/react";

interface CaseStudy {
  title: string;
  client: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  impact: string;
  tags: string[];
}

export default function Projects() {
  const caseStudies: CaseStudy[] = [
    {
      title: "MCS Global Service Bounty Program Expansion",
      client: "GE Oil & Gas",
      metric: "$31.6M",
      metricLabel: "Scaled Revenue (from $21.5M in 12 Mos)",
      challenge:
        "Global service teams operated reactively, missing consultative maintenance opportunities on mission-critical rotating machinery across international client sites.",
      solution:
        "Architected and deployed a consultative solution-provider framework that empowered field engineers to diagnose root-cause machinery issues and propose comprehensive service packages.",
      impact:
        "Expanded program revenue by over $10.1M in a single year, establishing a lasting global consultative standard.",
      tags: ["GE Oil & Gas", "Revenue Scaling", "Consultative Field Services", "Global Program Management"],
    },
    {
      title: "ServiceMax Global Resource Management Integration",
      client: "GE Oil & Gas",
      metric: "$2.3M / yr",
      metricLabel: "Variable Cost Productivity (VCP)",
      challenge:
        "Fragmented regional ERP systems and scheduling tools created severe cross-border resource friction, slow response times, and redundant administrative overhead.",
      solution:
        "Directed the end-to-end integration of ServiceMax with SAP, Salesforce, and BigMachines, establishing real-time scheduling visibility across international operating units.",
      impact:
        "Eliminated resource bottlenecks, enabled 156 worldwide leaders via 5 custom ERP training modules, and generated $2.3M in recurring annual cost productivity.",
      tags: ["SAP Integration", "ServiceMax", "Salesforce", "Resource Optimization", "VCP Productivity"],
    },
    {
      title: "Aftermarket Spare Parts & Outage Program Optimization",
      client: "Bently Nevada",
      metric: "130% ROI",
      metricLabel: "Project Return on Investment",
      challenge:
        "High-demand machinery turnarounds experienced delays and revenue loss due to suboptimal spare parts availability and disconnected sales-service workflows.",
      solution:
        "Diagnosed end-to-end parts logistics, aligned engineering proposals with procurement, and created a streamlined fulfillment mechanism for machinery condition monitoring hardware.",
      impact:
        "Generated ~$500K in new M&C Services revenue in Year 1 with 30% YoY growth and a verified 130% project ROI.",
      tags: ["Bently Nevada", "Spare Parts Strategy", "130% ROI", "Supply Chain", "Turnaround Readiness"],
    },
    {
      title: "24/7/365 Rapid Industrial Outage Response Network",
      client: "Tremor Vibration Services, LLC",
      metric: "11+ Years",
      metricLabel: "Continuous Emergency Field Support",
      challenge:
        "Unplanned rotating equipment trips and critical vibration spikes in power generation and refining plants require immediate on-site diagnostic expertise to prevent multi-million dollar downtime.",
      solution:
        "Established an agile, 24/7/365 emergency field service organization specializing in vibration diagnostics, laser alignment, and Bently Nevada / System 1 troubleshooting.",
      impact:
        "Delivered zero-delay emergency mobilizations across the Americas, protecting multi-million dollar rotating assets and securing long-term enterprise service agreements.",
      tags: ["Tremor Vibration", "24/7 Emergency Support", "Vibration Analysis", "Turbomachinery", "Refinery Outages"],
    },
  ];

  return (
    <section id="projects" className="py-24 bg-[#080d17] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Key Milestones & Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Featured Programs & Operational Transformations
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-3xl">
            Real enterprise transformations delivering verified financial returns, operational efficiency, and critical plant uptime.
          </p>
        </div>

        {/* 2x2 Bento Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {caseStudies.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-6 group shadow-xl shadow-black/40"
            >
              <div className="space-y-4">
                {/* Metric Callout & Company */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
                  <div>
                    <span className="text-xs uppercase font-semibold text-emerald-400 tracking-wider">
                      {project.client}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors mt-0.5">
                      {project.title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                      {project.metric}
                    </div>
                    <div className="text-[11px] font-medium text-slate-400">
                      {project.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Challenge & Solution details */}
                <div className="space-y-3 text-sm text-slate-300">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                      The Operational Challenge
                    </span>
                    <p className="leading-relaxed text-slate-300">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                      Strategic Execution & Architecture
                    </span>
                    <p className="leading-relaxed text-slate-300">
                      {project.solution}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20">
                    <span className="text-xs font-semibold text-emerald-400 block mb-0.5">
                      Verified Business Impact
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {project.impact}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/60">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
