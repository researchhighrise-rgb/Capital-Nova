import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const StockPreloader = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 220);
          return 100;
        }
        return prev + 20;
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="stock-preloader-main"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center m-section-default overflow-hidden select-none px-4"
        >
          {/* Architectural Background */}
          <div className="absolute inset-0 multyfi-hero-aura pointer-events-none" />
          <div className="absolute inset-0 multyfi-grid opacity-55 pointer-events-none" />

          {/* Centered Multyfi Elevated Card */}
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-[340px] rounded-[28px] m-card m-top-accent p-7 text-center"
          >
            {/* Orbital Progress Ring + Brand Mark */}
            <div className="relative w-20 h-20 mx-auto mb-5 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  className="opacity-15"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  fill="none"
                  stroke="url(#preloaderTealGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 0.16s ease-out' }}
                />
                <defs>
                  <linearGradient id="preloaderTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2EB2B6" />
                    <stop offset="100%" stopColor="#6E74E6" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center Emblem */} 
              <div className="absolute w-11 h-11 rounded-2xl bg-[#0F172B] flex items-center justify-center shadow-md">
                <div className="flex items-end gap-1 h-4">
                  <span className="w-1 h-2.5 bg-[#2EB2B6] rounded-sm" />
                  <span className="w-1 h-4 bg-[#00A76F] rounded-sm" />
                  <span className="w-1 h-3 bg-[#6E74E6] rounded-sm" />
                </div>
              </div>
            </div>

            {/* Brand Title */}
            <h1 className="text-xl font-extrabold font-barlow tracking-tight mb-1" style={{ color: 'var(--text-primary)' }}>
              CAPITAL <span className="text-[#2EB2B6]">NOVA</span>
            </h1>

            <p className="text-[11px] font-semibold tracking-wide uppercase text-[#0D9488] mb-5">
              {progress < 60 ? 'Syncing Market Analytics' : 'Verified SEBI Research Desk'}
            </p>

            {/* Animated Sparkline Drawing Bar */}
            <div
              className="rounded-2xl p-3 border mb-4"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <svg viewBox="0 0 180 34" className="w-full h-8 overflow-visible" aria-hidden="true">
                <motion.path
                  d="M 4 28 L 32 24 L 58 26 L 86 15 L 116 18 L 146 7 L 176 3"
                  fill="none"
                  stroke="#00A76F"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 0.15, ease: 'easeOut' }}
                />
              </svg>

              <div className="mt-2 flex items-center justify-between text-[11px] font-mono-num font-bold">
                <span style={{ color: 'var(--text-muted)' }}>INITIALIZING</span>
                <span className="text-[#0D9488]">{progress}%</span>
              </div>
            </div>

            {/* Regulatory Seal */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
              <ShieldCheck size={13} className="text-[#00A76F]" />
              <span>SEBI Registered RA · INH000009427</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StockPreloader;
