"use client";

import { motion } from "motion/react";

interface CompetencyGroup {
  category: string;
  icon: string;
  description: string;
  skills: string[];
}

export default function Expertise() {
  const competencies: CompetencyGroup[] = [
    {
      category: "Vibration & Condition Monitoring",
      icon: "⚡",
      description:
        "Comprehensive subject matter expertise in predictive maintenance (PdM), online condition monitoring hardware/software, and machinery health protection.",
      skills: [
        "Bently Nevada 3500 Systems",
        "Bently Nevada 3300 Systems",
        "System 1 Classic & Evo",
        "Metrix Vibration Instrumentation",
        "Brüel & Kjær Vibro (BK Vibro)",
        "Online CMS Architectures",
        "Root Cause Vibration Diagnostics",
        "Spectral & Orbit Analysis",
      ],
    },
    {
      category: "Rotating Equipment & Field Engineering",
      icon: "⚙️",
      description:
        "Engineering direction for heavy industrial machinery trains, plant outages, turnaround management, and 24/7/365 emergency field operations.",
      skills: [
        "Gas Turbines & Steam Turbines",
        "Centrifugal & Reciprocating Units",
        "Precision Laser Shaft Alignment",
        "Lube Oil Sample Diagnostics",
        "Balance of Plant (BOP) Systems",
        "Major Outage & Turnaround Readiness",
        "Dynamic In-Situ Rotor Balancing",
        "Hydrocarbon & Petrochemical Equipment",
      ],
    },
    {
      category: "Executive Strategy & P&L Governance",
      icon: "📈",
      description:
        "Building profitable service business models, contract negotiation, vendor procurement, and expanding enterprise gross margins.",
      skills: [
        "Executive P&L Oversight",
        "Master Service Agreement (MSA) Negotiations",
        "M&A Due Diligence & Integration",
        "Strategic Procurement & RFQ Management",
        "Supply Chain Cost Containment",
        "OEM Channel Partnership Strategy",
        "Enterprise Client Success",
        "Revenue Forecasting & Risk Mitigation",
      ],
    },
    {
      category: "Process Improvement & Enterprise Systems",
      icon: "📊",
      description:
        "Applying Six Sigma DMAIC methodologies and enterprise project management software to streamline international field operations.",
      skills: [
        "Six Sigma Green Belt (DMAIC)",
        "Primavera P6 Critical Path Scheduling",
        "Allen Bradley PLC & Automation",
        "Instrumentation & Electrical (I&E)",
        "SAP & Oracle Enterprise ERP",
        "ServiceMax Field Integration",
        "100% DISA Compliance Standards",
        "Cross-Border Resource Scheduling",
      ],
    },
  ];

  return (
    <section id="expertise" className="py-24 bg-[#070b14] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Core Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Subject Matter Expertise & Technical Proficiencies
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            A comprehensive matrix of mechanical condition monitoring tools, executive governance frameworks, and field engineering standards.
          </p>
        </div>

        {/* 4 Competency Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {competencies.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-6 shadow-xl shadow-black/40 group"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-emerald-500/40 transition-colors">
                    {group.icon}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {group.category}
                  </h3>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {group.description}
                </p>
              </div>

              {/* Skills Tags Grid */}
              <div className="pt-4 border-t border-slate-800/80">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block mb-2.5">
                  Key Toolsets & Proficiencies
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium px-3 py-1 rounded-md bg-slate-900/90 text-slate-200 border border-slate-700/80 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
