"use client";

import { motion } from "motion/react";

interface RoleItem {
  title: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  tags: string[];
}

export default function Experience() {
  const experiences: RoleItem[] = [
    {
      title: "Chief Executive Officer (CEO)",
      company: "Tremor Vibration Services, LLC",
      period: "Feb 2016 – Present (10+ Years)",
      location: "La Porte, TX",
      summary:
        "Directs corporate strategy, executive governance, client enterprise partnerships, and financial performance for a premier industrial condition monitoring and field services provider.",
      achievements: [
        "Architected and executed business strategies driving continuous top-line revenue growth and multi-year gross margin expansion.",
        "Implemented lean process improvements that yielded major annual cost reductions and elevated field engineering productivity.",
        "Built high-level OEM and industrial partnerships to deliver next-generation predictive maintenance and machinery diagnostics.",
        "Oversees mission-critical condition monitoring, plant asset health management, and diagnostic deployments across major refineries, power generation facilities, chemical plants, and pipelines throughout North America and Latin America.",
      ],
      tags: ["Executive Governance", "P&L Management", "Condition Monitoring", "OEM Partnerships", "Field Services"],
    },
    {
      title: "Business Owner & Founder",
      company: "Tremor Vibration Services, LLC",
      period: "Sep 2015 – Present (11 Years)",
      location: "Houston, TX Area",
      summary:
        "Founded and built Tremor Vibration Services into an agile, premier provider of 24x7x365 emergency industrial field service, vibration diagnostics, and turnaround engineering.",
      achievements: [
        "Built an on-call 24x7x365 rapid response field service organization delivering technical direction for installation, commissioning, and diagnostic troubleshooting.",
        "Provided expert domain direction for heavy industrial machinery trains (gas/steam turbines, compressors, pumps) across Power Generation, Chemical, Oil & Gas, and Paper Mill sectors.",
        "Delivered custom, scalable monitoring architectures that maximize client operational uptime and machinery life cycles.",
      ],
      tags: ["24/7 Field Operations", "Vibration Diagnostics", "Turbomachinery", "Outage Turnarounds", "Client Success"],
    },
    {
      title: "Assistant Service Manager & Process Improvement Leader",
      company: "Bently Nevada",
      period: "Sep 2010 – Jun 2015 (4 Years 10 Mos)",
      location: "Houston, TX",
      summary:
        "Orchestrated regional service strategies, operations processes, and cross-functional engineering teams across North American sales, marketing, and channel partners.",
      achievements: [
        "Delivered over $10M+ in services and hardware orders through integrated cross-functional alignment with sales, finance, and engineering divisions.",
        "Diagnosed and engineered an aftermarket spare parts program that expanded M&C Services revenue by ~$500K in Year 1 with 30% YoY growth and a 130% project ROI.",
        "Managed South Region operations capturing ~$7M in annual revenue while consistently exceeding customer satisfaction metrics.",
        "Enforced rigorous quality and safety protocols, achieving 100% DISA drug & alcohol testing compliance across the entire regional field team.",
        "Streamlined CAD drafting workflows to accelerate project handoffs and boost site lead execution efficiency.",
      ],
      tags: ["Bently Nevada 3500/3300", "System 1", "Process Optimization", "130% Project ROI", "DISA Compliance"],
    },
    {
      title: "Strategic Initiatives, Business Development & Global Scheduler",
      company: "GE Oil & Gas",
      period: "Sep 2009 – Jun 2013 (3 Years 10 Mos)",
      location: "Global Operations",
      summary:
        "Led enterprise global initiatives, resource management integrations, and international workforce scheduling across worldwide industrial business units.",
      achievements: [
        "Commanded the ServiceMax Global Resource Management Project, integrating SAP, Salesforce, and BigMachines to capture $2.3M/year in Variable Cost Productivity (VCP).",
        "Scaled the MCS Global Service Bounty Program revenue from $21.5M (2010) to $31.6M (2011) by converting field engineers into consultative solution providers.",
        "Spearheaded the MCS Certification Database rollout, delivering $1.2M in VCP and cutting service manager resource search times by 50% ($950K annual savings).",
        "Authored and deployed 5 comprehensive ERP training modules (SAP, Oracle, Data3, Steeb, Business Objects) enabling 156 global leaders.",
        "Created an international video knowledge-transfer repository capturing $2.6M in VCP and accelerating SOP compliance by 95%.",
      ],
      tags: ["Global Resource Management", "SAP / Salesforce / ServiceMax", "VCP Cost Savings", "$31.6M Program", "ERP Enablement"],
    },
    {
      title: "Manager – Project Management Field Services",
      company: "Credence Services, Inc.",
      period: "Jul 2008 – Jun 2009 (1 Year)",
      location: "Field Operations",
      summary:
        "Managed field service projects, heavy machinery logistics, and capital equipment programs during critical market transitions.",
      achievements: [
        "Launched an equipment rental program for idled machinery during the economic downturn, securing 20% margin gains.",
        "Instituted an automated purchase order tracking system ensuring rigorous expense accountability and cost containment.",
        "Optimized land-based oil rig demobilization logistics (crane and flatbed scheduling), reducing turnaround times by 3 days per rig (20% improvement).",
      ],
      tags: ["Field Project Management", "Rig Demobilization", "Fleet Optimization", "Cost Containment"],
    },
    {
      title: "Assistant Project Manager / Field Procurement Director",
      company: "Tanner Companies, Inc.",
      period: "Jan 2008 – Jul 2008 (7 Mos)",
      location: "Project Sites",
      summary:
        "Directed on-site subcontractor teams and critical path procurement for large-scale industrial and commercial construction projects.",
      achievements: [
        "Supervised subcontractors on a $20M project with 250+ on-site personnel, delivering the build on-time and within budgetary limits.",
        "Managed procurement activity and vendor contracts for project packages ranging between $20K and $150M.",
        "Maintained strict critical path project schedules using Primavera P6 controls.",
      ],
      tags: ["Primavera P6", "Subcontractor Governance", "$20M Project Controls", "Procurement"],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-[#070b14] relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            Career History
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Executive & Professional Experience
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            A continuous progression of leadership, operational turnaround, multi-million dollar program scale, and technical condition monitoring mastery.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-slate-800 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative group"
            >
              {/* Timeline marker node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#070b14] border-2 border-emerald-500 group-hover:border-emerald-400 group-hover:scale-125 transition-all shadow-sm shadow-emerald-500/50" />

              {/* Experience Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-all space-y-4 shadow-lg shadow-black/40">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="text-sm sm:text-base font-semibold text-emerald-400 mt-0.5">
                      {exp.company}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800 self-start sm:self-center">
                    <span>{exp.period}</span>
                    <span>·</span>
                    <span className="text-slate-400">{exp.location}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {exp.summary}
                </p>

                {/* Achievements List */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block">
                    Key Outcomes & Accomplishments
                  </span>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-emerald-400 text-base leading-none mt-1">▹</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-slate-900/80 text-slate-400 border border-slate-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}

          {/* Earlier Career & Foundations Box */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative group"
          >
            <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#070b14] border-2 border-slate-600" />
            <div className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-bold text-slate-200">
                  Early Career & Practical Foundation (2001 – 2007)
                </h3>
                <span className="text-xs text-slate-400">Banking, Operations & Research</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <strong className="text-white block text-sm mb-1">Bank of America (2007)</strong>
                  Personal Banker & Procurement Specialist — managed portfolio investments for premium and sports clients.
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <strong className="text-white block text-sm mb-1">WMS Enterprises (2006)</strong>
                  Marketing Developer & Research Analyst — northeast commercial expansion modeling.
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <strong className="text-white block text-sm mb-1">YMCA Tri-City Area (2005)</strong>
                  Event Coordinator — founded "Back on Track" program, raising $15K–$20K for youth athlete mentorship.
                </div>
                <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80">
                  <strong className="text-white block text-sm mb-1">Syracuse Glass & Hayden Lease (2001–2005)</strong>
                  Quality control systems, waste glass recycling programs, and oil & gas crew foremanship.
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
