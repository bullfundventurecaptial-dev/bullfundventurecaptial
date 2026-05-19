"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const aiSectors = [
  { title: "Foundation Models", desc: "Large language models, multimodal AI, and transformer architectures" },
  { title: "AI Infrastructure", desc: "Compute, training pipelines, MLOps, and model serving platforms" },
  { title: "Applied AI", desc: "Enterprise automation, conversational AI, and AI-native applications" },
  { title: "Autonomous Systems", desc: "Robotics, self-driving technology, and drone infrastructure" },
  { title: "AI Safety", desc: "Alignment research, interpretability, and responsible AI frameworks" },
  { title: "Edge AI", desc: "On-device intelligence, TinyML, and embedded machine learning" },
];

export default function AIInvestment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/ai-investment-bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/80 to-[#050505]/95" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Neural network visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square max-w-[480px] mx-auto relative">
              {/* Circular network rings */}
              {[1, 2, 3, 4].map((ring) => (
                <div
                  key={ring}
                  className="absolute rounded-full border"
                  style={{
                    inset: `${ring * 12}%`,
                    borderColor: `rgba(201, 168, 76, ${0.08 + ring * 0.03})`,
                    animation: `spin ${20 + ring * 5}s linear infinite${ring % 2 === 0 ? " reverse" : ""}`,
                  }}
                >
                  {/* Nodes */}
                  {Array.from({ length: 3 + ring }).map((_, j) => (
                    <div
                      key={j}
                      className="absolute w-2 h-2 rounded-full bg-gold/40"
                      style={{
                        top: "50%",
                        left: "50%",
                        transform: `rotate(${(360 / (3 + ring)) * j}deg) translateX(${50 - ring * 12}%) translate(-50%, -50%)`,
                      }}
                    />
                  ))}
                </div>
              ))}

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center animate-pulse-soft">
                  <span className="text-3xl">🧠</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="section-label mb-6 inline-flex">AI Investments</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mt-6 mb-6 leading-tight">
                Powering The{" "}
                <span className="text-gradient-gold">Intelligence</span>{" "}
                Revolution
              </h2>
              <p className="text-white/45 text-base leading-relaxed mb-10">
                Artificial intelligence is the defining technology of our era.
                BullFund Capital invests across the full AI stack — from
                foundational models and infrastructure to applied solutions
                reshaping every industry.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aiSectors.map((sector, i) => (
                <motion.div
                  key={sector.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
                  className="p-4 rounded-xl border border-white/[0.05] bg-white/[0.02] hover:border-gold/20 hover:bg-gold/[0.03] transition-all duration-300 cursor-default group"
                >
                  <h4 className="text-sm font-semibold text-white/80 mb-1 group-hover:text-gold transition-colors">
                    {sector.title}
                  </h4>
                  <p className="text-[0.72rem] text-white/30 leading-relaxed">
                    {sector.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
