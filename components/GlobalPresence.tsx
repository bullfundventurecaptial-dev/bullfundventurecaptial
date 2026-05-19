"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";

const AnimatedGlobe = dynamic(() => import("./AnimatedGlobe"), { ssr: false });

const offices = [
  {
    city: "New York",
    type: "Global Headquarters",
    detail: "Americas Investment Operations",
  },
  {
    city: "London",
    type: "European Hub",
    detail: "EMEA Investment Operations",
  },
  {
    city: "Singapore",
    type: "Asia-Pacific Hub",
    detail: "APAC Investment Operations",
  },
  {
    city: "Dubai",
    type: "Middle East Hub",
    detail: "MENA Investment Operations",
  },
];

export default function GlobalPresence() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="global" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/images/global-presence-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/80 to-[#050505]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="section-label mb-6 inline-flex">Global Reach</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-5">
            A Truly{" "}
            <span className="text-gradient-gold">Global</span> Platform
          </h2>
          <p className="text-white/40 max-w-[600px] mx-auto text-base leading-relaxed">
            With offices across four continents, we identify and support the
            world&apos;s most promising companies wherever innovation emerges.
          </p>
        </motion.div>

        {/* Globe + Offices */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Three.js Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <AnimatedGlobe />
          </motion.div>

          {/* Office Cards */}
          <div className="space-y-4">
            {offices.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.12 }}
                className="glass-card p-5 flex items-center gap-5 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/[0.08] border border-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/[0.15] transition-colors">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-gold"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white/90 group-hover:text-gold transition-colors">
                    {office.city}
                  </h4>
                  <p className="text-[0.72rem] text-gold/60 font-medium uppercase tracking-wider">
                    {office.type}
                  </p>
                  <p className="text-[0.72rem] text-white/30 mt-0.5">
                    {office.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
