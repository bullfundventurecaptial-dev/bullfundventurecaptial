"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const companies = [
  { name: "NexaChain", sector: "Blockchain", stage: "Series B", raised: "$45M" },
  { name: "Aizu Coin", sector: "Crypto", stage: "Seed", raised: "$4M" },
  { name: "VaultPay", sector: "FinTech", stage: "Series C", raised: "$80M" },
  { name: "DefiLabs", sector: "DeFi", stage: "Seed", raised: "$8M" },
  { name: "Orbiter", sector: "Web3", stage: "Series B", raised: "$32M" },
  { name: "QuantumEdge", sector: "AI", stage: "Series A", raised: "$22M" },
  { name: "ChainGuard", sector: "Crypto", stage: "Series B", raised: "$55M" },
  { name: "FlowFi", sector: "DeFi", stage: "Series A", raised: "$15M" },
  { name: "MetaVault", sector: "Digital Assets", stage: "Seed", raised: "$6M" },
  { name: "SynapseNet", sector: "AI", stage: "Growth", raised: "$120M" },
  { name: "LedgerX Pro", sector: "FinTech", stage: "Series C", raised: "$95M" },
  { name: "AetherLabs", sector: "Blockchain", stage: "Series A", raised: "$20M" },
];

const sectorColors: Record<string, string> = {
  Blockchain: "border-emerald/30 text-emerald/70 bg-emerald/[0.05]",
  AI: "border-blue-400/30 text-blue-400/70 bg-blue-400/[0.05]",
  FinTech: "border-gold/30 text-gold/70 bg-gold/[0.05]",
  DeFi: "border-purple-400/30 text-purple-400/70 bg-purple-400/[0.05]",
  Web3: "border-cyan-400/30 text-cyan-400/70 bg-cyan-400/[0.05]",
  Crypto: "border-orange-400/30 text-orange-400/70 bg-orange-400/[0.05]",
  "Digital Assets": "border-pink-400/30 text-pink-400/70 bg-pink-400/[0.05]",
};

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url('/images/portfolio-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/90 to-[#050505]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-flex">Portfolio</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-5">
            Companies We&apos;ve{" "}
            <span className="text-gradient-gold">Backed</span>
          </h2>
          <p className="text-white/40 max-w-[600px] mx-auto text-base leading-relaxed">
            A curated selection from our portfolio of high-conviction
            investments across technology and financial innovation.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {companies.map((co, i) => (
            <motion.div
              key={co.name}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass-card p-6 group cursor-pointer"
            >
              {/* Company Icon */}
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-4 group-hover:border-gold/30 transition-colors">
                <span className="text-xl font-bold text-gradient-gold font-display">
                  {co.name.charAt(0)}
                </span>
              </div>

              <h3 className="text-base font-semibold text-white/90 mb-2 group-hover:text-gold transition-colors">
                {co.name}
              </h3>

              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`px-2 py-0.5 text-[0.6rem] rounded-md border ${
                    sectorColors[co.sector] || "border-white/20 text-white/50"
                  }`}
                >
                  {co.sector}
                </span>
                <span className="text-[0.65rem] text-white/25">{co.stage}</span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-bold text-gold">{co.raised}</span>
                <span className="text-[0.6rem] text-white/25 uppercase tracking-wider">
                  Raised
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
