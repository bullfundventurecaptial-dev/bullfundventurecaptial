"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="loading-screen"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-20 h-20 relative mx-auto mb-2 overflow-hidden">
              <Image
                src="/logo.png"
                alt="BullFund Capital"
                fill
                className="object-cover object-left"
                priority
              />
            </div>
          </motion.div>

          {/* Brand Text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="text-[0.7rem] font-bold tracking-[0.3em] uppercase text-gradient-gold mb-1">
              Bull Fund
            </div>
            <div className="text-[0.55rem] tracking-[0.25em] uppercase text-white/25">
              Venture Capital
            </div>
          </motion.div>

          {/* Loading Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="loading-bar"
          >
            <div className="loading-bar-fill" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
