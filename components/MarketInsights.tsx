"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const insights = [
  {
    category: "Market Research",
    title: "The State of AI Infrastructure: 2026 Investment Outlook",
    excerpt:
      "Our deep-dive analysis on the $500B+ AI infrastructure market and where we see the greatest asymmetric opportunities for institutional investors.",
    date: "May 2026",
    readTime: "12 min",
  },
  {
    category: "Crypto Thesis",
    title: "DeFi 3.0: The Institutional Adoption Wave",
    excerpt:
      "How regulatory clarity and improved infrastructure are driving institutional capital into decentralized finance at unprecedented scale.",
    date: "April 2026",
    readTime: "8 min",
  },
  {
    category: "Investment Memo",
    title: "Web3 Social: The Next Consumer Platform Shift",
    excerpt:
      "Why we believe decentralized social platforms represent a generational consumer investment opportunity worth $100B+.",
    date: "March 2026",
    readTime: "10 min",
  },
  {
    category: "Quarterly Letter",
    title: "Q1 2026 LP Letter: Navigating Macro Uncertainty",
    excerpt:
      "Our portfolio strategy in an evolving macro environment — sector allocation, risk management, and key thesis updates.",
    date: "March 2026",
    readTime: "15 min",
  },
];

export default function MarketInsights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="insights" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/market-intelligence-bg.png')" }}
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
          <span className="section-label mb-6 inline-flex">
            <span className="w-2 h-2 rounded-full bg-gold animate-glow-pulse" />
            Insights & Research
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-5">
            Market{" "}
            <span className="text-gradient-gold">Intelligence</span>
          </h2>
          <p className="text-white/40 max-w-[600px] mx-auto text-base leading-relaxed">
            Proprietary research and thought leadership from our investment
            team, covering macro trends, sector analyses, and portfolio insights.
          </p>
        </motion.div>

        {/* Insights Grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {insights.map((article, i) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="glass-card p-7 group cursor-pointer"
            >
              {/* Category + Date */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider rounded-full border border-gold/25 text-gold/70 bg-gold/[0.04]">
                  {article.category}
                </span>
                <span className="text-[0.7rem] text-white/25">
                  {article.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white/90 mb-3 leading-snug group-hover:text-gold transition-colors duration-300">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="text-[0.8rem] text-white/35 leading-relaxed mb-5">
                {article.excerpt}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
                <span className="text-[0.7rem] text-white/25">
                  {article.readTime} read
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.75rem] text-gold/60 group-hover:text-gold transition-colors font-medium">
                  Read More
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="group-hover:translate-x-1 transition-transform"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
