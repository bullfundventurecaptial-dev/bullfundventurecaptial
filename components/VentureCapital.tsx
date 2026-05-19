"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const highlights = [
  {
    title: "Seed & Pre-Seed",
    desc: "We back exceptional founders at the earliest stages with conviction capital and hands-on operational support.",
    metric: "$500K – $5M",
    metricLabel: "Check Size",
  },
  {
    title: "Series A & B",
    desc: "Scaling proven business models with growth capital, talent networks, and strategic partnerships.",
    metric: "$5M – $25M",
    metricLabel: "Check Size",
  },
  {
    title: "Growth Equity",
    desc: "Pre-IPO and growth-stage investments in category-defining companies with clear paths to market leadership.",
    metric: "$25M – $100M",
    metricLabel: "Check Size",
  },
];

export default function VentureCapital() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/venture-capital-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/80 to-[#050505]/95" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label mb-6 inline-flex">Venture Capital</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-6 leading-tight">
              Backing <span className="text-gradient-gold">Visionary</span>{" "}
              Founders
            </h2>
            <p className="text-white/45 text-base leading-relaxed mb-8">
              Our venture capital practice identifies and supports
              category-defining companies across technology, fintech, and
              digital infrastructure. We combine deep sector expertise with a
              global network to help founders scale from inception to IPO.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {["Enterprise SaaS", "DeepTech", "BioTech", "Climate", "Consumer"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-[0.7rem] rounded-full border border-white/10 text-white/40 hover:border-gold/30 hover:text-gold transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <a href="#portfolio" className="btn-primary">
              View Portfolio
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </motion.div>

          {/* Right Cards */}
          <div className="space-y-5">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="glass-card p-6 flex items-start gap-5"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gold/[0.08] border border-gold/20 flex items-center justify-center">
                  <span className="text-gold text-lg font-bold font-display">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-semibold text-white/90 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[0.78rem] text-white/35 leading-relaxed mb-3">
                    {item.desc}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gold">
                      {item.metric}
                    </span>
                    <span className="text-[0.65rem] text-white/25 uppercase tracking-wider">
                      {item.metricLabel}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
