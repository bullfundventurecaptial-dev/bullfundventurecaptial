"use client";

import { motion } from "framer-motion";
import ParticleField from "./ParticleField";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.png')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-[#050505]/75 to-[#050505] z-[0]" />

      {/* Radial Glow */}
      <div className="absolute inset-0 z-[0]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/[0.03] blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-bull-green/[0.04] blur-[120px]" />
      </div>

      {/* Particles */}
      <ParticleField />

      {/* Content */}
      <div className="relative z-10 max-w-[1100px] mx-auto px-6 text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <span className="section-label">
            <span className="w-2 h-2 rounded-full bg-gold animate-glow-pulse" />
            Global Investment Firm
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.2rem] font-bold leading-[1.08] tracking-tight mb-7"
        >
          Investing In The{" "}
          <span className="text-gradient-gold">Future</span>
          <br />
          Of Global{" "}
          <span className="text-gradient-green">Innovation</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-lg md:text-xl text-white/95 max-w-[700px] mx-auto leading-relaxed mb-10 font-medium drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]"
        >
          BullFund Capital partners with visionary founders, blockchain
          ecosystems, AI infrastructure, and next-generation financial
          technologies.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#investments" className="btn-primary text-base px-8 py-4">
            Explore Investments
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn-secondary text-base px-8 py-4">
            Pitch Your Startup
          </a>
        </motion.div>

        {/* Stats preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-[800px] mx-auto"
        >
          {[
            { value: "$2.5B+", label: "Assets Under Management" },
            { value: "150+", label: "Portfolio Companies" },
            { value: "25+", label: "Countries" },
            { value: "40+", label: "Unicorns Created" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6 + i * 0.1 }}
              className="text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-gradient-gold font-display">
                {stat.value}
              </div>
              <div className="text-[0.7rem] text-white/35 uppercase tracking-[0.12em] mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-white/25">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold/50 to-transparent animate-[scroll-indicator_2s_ease-in-out_infinite]" />
      </motion.div>
    </section>
  );
}
