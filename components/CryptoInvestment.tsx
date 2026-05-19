"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const cryptoAreas = [
  {
    icon: "🔗",
    title: "Layer 1 & Layer 2",
    desc: "Investing in next-gen blockchain infrastructure — scalable, secure, and decentralized.",
    examples: ["Ethereum Ecosystem", "Alt-L1s", "Rollups", "ZK-Proofs"],
  },
  {
    icon: "🔄",
    title: "DeFi Protocols",
    desc: "Backing decentralized exchanges, lending protocols, and yield optimization platforms.",
    examples: ["DEXs", "Lending", "Derivatives", "Stablecoins"],
  },
  {
    icon: "🪙",
    title: "Token Ecosystems",
    desc: "Strategic investments in tokenomics, governance frameworks, and utility token design.",
    examples: ["Governance", "Utility Tokens", "NFT Infrastructure", "DAOs"],
  },
  {
    icon: "🛡️",
    title: "Security & Compliance",
    desc: "Infrastructure for institutional-grade custody, auditing, and regulatory compliance.",
    examples: ["Custody", "Audit Tools", "KYC/AML", "Insurance"],
  },
];

export default function CryptoInvestment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/crypto-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/75 to-[#050505]" />

      {/* Animated network lines (CSS) */}
      <div className="absolute inset-0 z-[1] opacity-20">
        <div className="absolute top-20 left-10 w-40 h-40 border border-bull-green/20 rounded-full animate-pulse-soft" />
        <div className="absolute top-40 right-20 w-60 h-60 border border-gold/10 rounded-full animate-pulse-soft" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-32 left-1/3 w-32 h-32 border border-emerald/15 rounded-full animate-pulse-soft" style={{ animationDelay: "2s" }} />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-flex">
            <span className="w-2 h-2 rounded-full bg-emerald animate-glow-pulse" />
            Digital Assets & Crypto
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-5">
            The New{" "}
            <span className="text-gradient-green">Financial Frontier</span>
          </h2>
          <p className="text-white/40 max-w-[650px] mx-auto text-base leading-relaxed">
            We are deeply embedded in the crypto ecosystem, investing across
            protocols, DeFi, and Web3 infrastructure to capture the
            paradigm shift in global finance.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          {cryptoAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              className="glass-card-green p-7 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald/[0.08] border border-emerald/20 flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {area.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white/90 mb-2 group-hover:text-emerald transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-[0.8rem] text-white/35 leading-relaxed mb-4">
                    {area.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {area.examples.map((ex) => (
                      <span
                        key={ex}
                        className="px-2.5 py-1 text-[0.65rem] rounded-md bg-emerald/[0.06] border border-emerald/15 text-emerald/60"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 text-emerald text-sm font-medium hover:text-bull-green transition-colors group"
          >
            Explore Crypto Portfolio
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
