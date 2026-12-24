import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, ArrowRight, Activity, Star,
  CheckCircle2, ChevronRight, Lock, TrendingUp, Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteContent } from '../../context/SiteContentContext';

const HeroSection = () => {
  const { content } = useSiteContent();
  const h = content.hero;
  const strategyList = Array.isArray(h.strategies) && h.strategies.length > 0 ? h.strategies : [];
  const [activeIdx, setActiveIdx] = useState(0);
  const safeIdx = activeIdx < strategyList.length ? activeIdx : 0;
  const currentStrat = strategyList[safeIdx] || strategyList[0] || {};

  const avatars = [
    { initials: "RK", bg: "from-[#2EB2B6] to-[#0D9488]" },
    { initials: "PS", bg: "from-[#6E74E6] to-[#4338CA]" },
    { initials: "AM", bg: "from-[#0C68E9] to-[#063BA7]" },
    { initials: "VN", bg: "from-[#00A76F] to-[#118D57]" },
    { initials: "SK", bg: "from-[#F59E0B] to-[#B76E00]" },
  ];

  return (
    <section className="relative pt-32 pb-14 sm:pt-36 sm:pb-16 md:pt-40 md:pb-20 overflow-hidden m-section-default">
      {/* Multyfi Hero Architectural Background: Multi-point Radial Aura + 72px Grid + Concentric Orbital Rings */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {h.heroBgImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.06]"
            style={{ backgroundImage: `url('${h.heroBgImage}')` }}
          />
        )}
        <div className="absolute inset-0 multyfi-hero-aura" />
        <div className="absolute inset-0 multyfi-grid opacity-70" />
        <div className="absolute -right-28 -top-24 md:-right-20 md:-top-16 w-[520px] h-[520px] rounded-full border border-[#0C68E9]/15" />
        <div className="absolute -right-20 -top-8 md:right-10 md:top-20 w-[360px] h-[360px] rounded-full border border-[#FFAB00]/20" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">

          {/* Left Hero Column (max-w-640px matching Multyfi proportions) */}
          <div className="flex-1 max-w-[640px] flex flex-col items-center lg:items-start text-center lg:text-left gap-5">

            {/* Soft Lavender Pill Tag (Multyfi Style) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full shadow-[0_4px_12px_rgba(15,23,42,0.08)]"
              style={{
                backgroundColor: 'var(--bg-pill-lavender)',
                border: '1px solid rgba(110, 116, 230, 0.22)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A76F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A76F]" />
              </span>
              <Sparkles size={13} className="text-[#6E74E6]" />
              <span className="text-xs font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {h.badgeText}
              </span>
            </motion.div>

            {/* Barlow 800 Display Headline (52px desktop, -1.3px tracking, #2EB2B6 highlight) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="space-y-3"
            >
              <h1
                className="font-barlow font-extrabold tracking-[-0.025em] leading-[1.08] text-[28px] sm:text-[40px] md:text-[52px]"
                style={{ color: 'var(--text-primary)' }}
              >
                {h.headlineStart} <span className="text-[#2EB2B6]">{h.headlineHighlight}</span>
                <span className="block">{h.headlineEnd}</span>
              </h1>
              <p
                className="text-sm sm:text-base md:text-[18px] leading-[1.65] max-w-[500px] mx-auto lg:mx-0"
                style={{ color: 'var(--text-muted)' }}
              >
                {h.subtitle}
              </p>
            </motion.div>

            {/* Multyfi Social Proof & Regulatory Credential Block */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="flex flex-col items-center lg:items-start gap-3.5"
            >
              {/* SEBI Accredited White Chip */}
              <div
                className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[10px] shadow-[0_1px_2px_rgba(15,23,42,0.06)] border"
                style={{
                  backgroundColor: 'var(--bg-paper)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <ShieldCheck size={17} className="text-[#0D9488]" />
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <span style={{ color: 'var(--text-primary)' }}>{h.sebiBadgeLabel}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{h.sebiBadgeText}</span>
                </div>
              </div>

              {/* Overlapping Avatars + 5-Star Rating */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <div className="flex items-center -space-x-2">
                  {avatars.map((av, idx) => (
                    <div
                      key={idx}
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${av.bg} text-white text-[10px] font-bold flex items-center justify-center ring-2`}
                      style={{ '--tw-ring-color': 'var(--bg-default)' }}
                    >
                      {av.initials}
                    </div>
                  ))}
                </div>

                <div className="text-left">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-[#FFB900] text-[#FFB900]" />
                    ))}
                    <span className="text-xs font-extrabold ml-1" style={{ color: 'var(--text-primary)' }}>{h.rating}</span>
                  </div>
                  <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    {h.ratingNote}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Multyfi Dark Ink Primary Action Buttons (#0F172B) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 w-full sm:w-auto pt-1"
            >
              <Link
                to={h.primaryCtaLink || "/services"}
                className="w-full sm:w-auto px-6 py-3.5 rounded-[16px] m-btn-ink text-sm flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <span>{h.primaryCtaText}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to={h.secondaryCtaLink || "/investor"}
                className="w-full sm:w-auto px-5 py-3.5 rounded-[16px] border text-sm font-bold flex items-center justify-center gap-2 transition-all hover:border-[#2EB2B6] hover:text-[#0D9488] cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-paper)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <ShieldCheck size={16} className="text-[#2EB2B6]" />
                <span>{h.secondaryCtaText}</span>
              </Link>
            </motion.div>

            {/* Trust Micro-Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-1.5 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
              {(Array.isArray(h.trustBadges) ? h.trustBadges : []).map((badge, idx) => (
                <span key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#00A76F]" /> {badge}
                </span>
              ))}
            </div>

          </div>

          {/* Right Column: Multyfi Signature 420px Elevated Card with 4px Top Gradient Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="w-full lg:w-[420px] shrink-0"
          >
            <div className="rounded-[28px] m-card m-top-accent p-5 sm:p-6">

              {/* Terminal Top Status Header */}
              <div className="flex items-center justify-between pb-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#00A76F] animate-pulse" />
                  <span className="text-xs font-bold tracking-wide uppercase" style={{ color: 'var(--text-primary)' }}>
                    {h.terminalTitle}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#00A76F]/10 text-[#00A76F] text-[10px] font-bold font-mono-num">
                  {h.terminalBadge}
                </span>
              </div>

              {/* Sliding Tab Selector */}
              <div
                className="grid gap-1 p-1 rounded-[14px] my-4 border relative"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-subtle)',
                  gridTemplateColumns: `repeat(${Math.max(1, Math.min(strategyList.length, 3))}, minmax(0, 1fr))`,
                }}
              >
                {strategyList.map((strat, idx) => {
                  const isSelected = safeIdx === idx;
                  return (
                    <button
                      key={strat.key || idx}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative py-2 text-[11px] font-bold rounded-[10px] transition-colors cursor-pointer z-10 ${
                        isSelected ? 'text-white' : 'hover:text-[#0D9488]'
                      }`}
                      style={!isSelected ? { color: 'var(--text-muted)' } : undefined}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="heroStratTab"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#2EB2B6] rounded-[10px] shadow-sm -z-10"
                        />
                      )}
                      {strat.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Signal Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={safeIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3.5"
                >
                  {/* Instrument + Sparkline + Confluence */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488] block">
                        {currentStrat.type}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold font-barlow truncate mt-0.5" style={{ color: 'var(--text-primary)' }}>
                        {currentStrat.instrument}
                      </h3>
                      <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                        {currentStrat.category}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <svg viewBox="0 0 100 32" className="w-14 h-7 overflow-visible hidden sm:block" aria-hidden="true">
                        <path
                          d={currentStrat.sparkline}
                          fill="none"
                          stroke="#00A76F"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="text-right px-2.5 py-1.5 rounded-xl bg-[#00A76F]/10 border border-[#00A76F]/25">
                        <span className="text-[9px] font-bold text-[#00A76F] block leading-none uppercase">
                          Confluence
                        </span>
                        <span className="text-base font-extrabold text-[#00A76F] font-mono-num leading-tight">
                          {currentStrat.confluence}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Trade Levels Matrix */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div
                      className="p-2 rounded-xl border"
                      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="text-[9px] font-bold uppercase block" style={{ color: 'var(--text-muted)' }}>Entry</span>
                      <span className="text-xs font-mono-num font-bold" style={{ color: 'var(--text-primary)' }}>{currentStrat.entry}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-[#FF5630]/10 border border-[#FF5630]/25">
                      <span className="text-[9px] font-bold text-[#FF5630] uppercase block">Stop Loss</span>
                      <span className="text-xs font-mono-num font-bold text-[#FF5630]">{currentStrat.stopLoss}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-[#00A76F]/10 border border-[#00A76F]/25">
                      <span className="text-[9px] font-bold text-[#00A76F] uppercase block">Target 1</span>
                      <span className="text-xs font-mono-num font-bold text-[#00A76F]">{currentStrat.target1}</span>
                    </div>
                    <div className="p-2 rounded-xl bg-[#2EB2B6]/10 border border-[#2EB2B6]/30">
                      <span className="text-[9px] font-bold text-[#0D9488] uppercase block">Target 2</span>
                      <span className="text-xs font-mono-num font-bold text-[#0D9488]">{currentStrat.target2}</span>
                    </div>
                  </div>

                  {/* Triggers */}
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(currentStrat.indicators) ? currentStrat.indicators : []).map((ind, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg border text-[10px] font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        ✓ {ind}
                      </span>
                    ))}
                  </div>

                  {/* Status Banner */}
                  <div className="px-3.5 py-2.5 rounded-xl bg-[#2EB2B6]/10 border border-[#2EB2B6]/25 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Activity size={14} className="text-[#0D9488] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase text-[#0D9488] truncate">
                          {currentStrat.status}
                        </div>
                        <div className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                          Ratio: <span className="font-mono-num font-bold">{currentStrat.riskReward}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 text-[#00A76F]">
                      <TrendingUp size={13} />
                      <span className="text-xs font-mono-num font-bold">{currentStrat.gain}</span>
                    </div>
                  </div>

                  {/* Primary Multyfi Teal Full-Width Button */}
                  <Link
                    to={h.terminalCtaLink || "/services"}
                    className="w-full min-h-[48px] rounded-[14px] m-btn-teal text-sm flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>{h.terminalCtaText}</span>
                    <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  {/* Multyfi Card Bottom Regulatory Pill */}
                  <Link
                    to="/investor"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-[11px] font-semibold text-[#0D9488] hover:underline"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <Lock size={12} />
                    <span>{h.terminalFooterText}</span>
                  </Link>
                </motion.div>
              </AnimatePresence>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
