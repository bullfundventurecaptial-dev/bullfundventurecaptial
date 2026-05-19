"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const team = [
  {
    name: "Alexander Rothschild",
    role: "Founder & Managing Partner",
    bio: "20+ years in institutional finance. Former MD at Goldman Sachs. Harvard MBA.",
    expertise: ["Strategy", "LP Relations", "Macro"],
  },
  {
    name: "Victoria Chen",
    role: "General Partner, Crypto",
    bio: "Early Bitcoin investor. Former Head of Digital Assets at Fidelity. Stanford CS.",
    expertise: ["Crypto", "DeFi", "Tokenomics"],
  },
  {
    name: "Marcus Sterling",
    role: "General Partner, AI & DeepTech",
    bio: "Ex-Google DeepMind researcher. Led $2B+ in AI investments. MIT PhD.",
    expertise: ["AI/ML", "Robotics", "Infrastructure"],
  },
  {
    name: "Sarah Nakamura",
    role: "Partner, Venture Capital",
    bio: "10+ years in early-stage investing. Former Sequoia Capital VP. Wharton MBA.",
    expertise: ["SaaS", "FinTech", "Growth"],
  },
  {
    name: "James Al-Rashid",
    role: "Partner, Private Equity",
    bio: "15+ years in PE. Former Blackstone Director. Sovereign wealth fund advisor.",
    expertise: ["PE", "M&A", "Restructuring"],
  },
  {
    name: "Elena Petrova",
    role: "Chief Investment Officer",
    bio: "Former CIO at a $10B sovereign fund. Oxford PPE, CFA Charterholder.",
    expertise: ["Portfolio", "Risk", "Allocation"],
  },
];

export default function TeamLeadership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: "url('/images/about-bg.png')" }}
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
          <span className="section-label mb-6 inline-flex">Leadership</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-5">
            World-Class{" "}
            <span className="text-gradient-gold">Investment Team</span>
          </h2>
          <p className="text-white/40 max-w-[600px] mx-auto text-base leading-relaxed">
            Our partners bring decades of experience across institutional
            finance, technology, and venture capital from the world&apos;s
            leading firms.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              className="glass-card p-7 group"
            >
              {/* Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/[0.05] border border-gold/20 flex items-center justify-center mb-5 group-hover:border-gold/40 transition-colors">
                <span className="text-2xl font-bold font-display text-gradient-gold">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>

              {/* Name & Role */}
              <h3 className="text-base font-semibold text-white/90 mb-1 group-hover:text-gold transition-colors">
                {member.name}
              </h3>
              <p className="text-[0.72rem] text-gold/60 font-medium uppercase tracking-wider mb-3">
                {member.role}
              </p>

              {/* Bio */}
              <p className="text-[0.78rem] text-white/35 leading-relaxed mb-4">
                {member.bio}
              </p>

              {/* Expertise Tags */}
              <div className="flex flex-wrap gap-2">
                {member.expertise.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[0.6rem] rounded-md border border-white/[0.06] text-white/30 bg-white/[0.02]"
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
