"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const sectors = [
  {
    icon: "💎",
    title: "Venture Capital",
    desc: "Seed to Series C investments in transformative technology companies.",
  },
  {
    icon: "🏛️",
    title: "Private Equity",
    desc: "Growth equity and buyout strategies for established market leaders.",
  },
  {
    icon: "₿",
    title: "Crypto Investments",
    desc: "Strategic positions in digital currencies and token ecosystems.",
  },
  {
    icon: "⛓️",
    title: "Blockchain",
    desc: "Infrastructure, protocols, and Layer 1/Layer 2 solutions.",
  },
  {
    icon: "🌐",
    title: "Web3",
    desc: "Decentralized applications, DAOs, and the ownership economy.",
  },
  {
    icon: "🤖",
    title: "AI Investments",
    desc: "Artificial intelligence, machine learning, and autonomous systems.",
  },
  {
    icon: "📊",
    title: "FinTech",
    desc: "Next-gen banking, payments, lending, and financial infrastructure.",
  },
  {
    icon: "🔄",
    title: "DeFi",
    desc: "Decentralized finance protocols, AMMs, and yield infrastructure.",
  },
  {
    icon: "🪙",
    title: "Digital Assets",
    desc: "NFTs, tokenized real-world assets, and digital collectibles.",
  },
  {
    icon: "🏦",
    title: "Institutional Capital",
    desc: "Fund-of-funds, LP solutions, and institutional-grade products.",
  },
];

export default function InvestmentSectors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="investments" className="relative py-28 overflow-hidden" ref={ref}>
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/[0.02] blur-[200px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-6 inline-flex">Investment Focus</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-5">
            Sectors We{" "}
            <span className="text-gradient-gold">Invest In</span>
          </h2>
          <p className="text-white/40 max-w-[600px] mx-auto text-base leading-relaxed">
            We deploy capital across the full spectrum of emerging technology
            and financial innovation — from early-stage ventures to growth-stage
            market leaders.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass-card p-6 text-center group cursor-pointer"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {sector.icon}
              </div>
              <h3 className="text-sm font-semibold mb-2 text-white/90 group-hover:text-gold transition-colors">
                {sector.title}
              </h3>
              <p className="text-[0.72rem] text-white/35 leading-relaxed">
                {sector.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
