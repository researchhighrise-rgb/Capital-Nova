import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../Firebase';
import {
  Menu, X, ShieldCheck, ChevronDown, Zap,
  ArrowUpRight, Play, Pause, Sun, Moon,
  Layers, Lock, CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnimation } from '../context/AnimationContext';
import { useTheme } from '../context/ThemeContext';
import { useSiteContent } from '../context/SiteContentContext';
import MarketTicker from './MarketTicker';

const Navbar = () => {
  const [openForPath, setOpenForPath] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [services, setServices] = useState([]);
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isPoliciesHovered, setIsPoliciesHovered] = useState(false);
  const { isPaused, toggleAnimation } = useAnimation();
  const { toggleTheme, isDark } = useTheme();
  const { content } = useSiteContent();
  const g = content.global;
  const location = useLocation();
  const isOpen = openForPath === location.pathname;
  const setIsOpen = (next) => {
    setOpenForPath((prev) => {
      const value = typeof next === 'function' ? next(prev === location.pathname) : next;
      return value ? location.pathname : null;
    });
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Research', href: '/services' },
    { name: 'Investor Charter', href: '/investor' },
    { name: 'Complaints', href: '/complaints' },
  ];

  const policyLinks = [
    { name: 'Pay / Activate', href: '/payment', icon: CreditCard, highlight: true },
    { name: 'KYC & Agreement', href: '/kyc', icon: ShieldCheck },
    { name: 'Fraud Alerts', href: '/alerts', icon: Zap },
    { name: 'Legal Disclaimer', href: '/disclaimer', icon: Lock },
    { name: 'Refund Policy', href: '/refund', icon: Layers },
    { name: 'AML Policy', href: '/aml', icon: ShieldCheck },
    { name: 'Terms of Service', href: '/terms', icon: Layers },
    { name: 'Privacy Policy', href: '/privacy', icon: Lock },
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "services"));
        const servicesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        servicesData.sort((a, b) => (Number(a.indexNumber) || 0) - (Number(b.indexNumber) || 0));
        setServices(servicesData);
      } catch (e) {
        console.error("Failed to load services in header", e);
      }
    };
    fetchServices();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on Escape key and lock background scroll while open
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const fullCtaLabel = g.headerCtaText || "Pay / Activate";
  const compactCtaLabel = fullCtaLabel.split('/')[0].trim() || "Pay";

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] flex flex-col pointer-events-none">
      {/* Top Telemetry Market Ticker */}
      <div className="pointer-events-auto">
        <MarketTicker />
      </div>

      {/* Multyfi-Style Floating Frosted Pill Header */}
      <div className="w-full max-w-[1280px] mx-auto px-2.5 sm:px-4 md:px-6 pt-2 md:pt-3.5 flex justify-center relative z-[102]">
        <div
          className={`pointer-events-auto w-full transition-all duration-300 backdrop-blur-md rounded-[18px] md:rounded-[33px] px-2.5 sm:px-5 lg:px-9 ${
            isScrolled ? 'h-[52px] md:h-[64px]' : 'h-[54px] md:h-[68px]'
          } flex items-center justify-between gap-2 min-w-0`}
          style={{
            backgroundColor: 'var(--bg-header)',
            border: '1px solid var(--border-header)',
            boxShadow: 'var(--shadow-header)',
          }}
        >
          {/* Left: Mobile Drawer Trigger + Brand Identity */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-9 h-9 rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0"
              style={{
                color: 'var(--text-primary)',
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,43,0.06)',
              }}
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer min-w-0">
              {g.logoUrl ? (
                <img
                  src={g.logoUrl}
                  alt={`${g.brandPart1} ${g.brandPart2}`}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-contain shrink-0"
                />
              ) : (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] p-[1.5px] shadow-sm shrink-0">
                  <div className="w-full h-full bg-[#0F172B] rounded-[10px] flex items-center justify-center">
                    <div className="flex items-end gap-0.5 h-3.5 sm:h-4">
                      <span className="w-[3px] sm:w-1 h-2 sm:h-2.5 bg-[#2EB2B6] rounded-sm" />
                      <span className="w-[3px] sm:w-1 h-3.5 sm:h-4 bg-[#00A76F] rounded-sm" />
                      <span className="w-[3px] sm:w-1 h-2.5 sm:h-3 bg-[#6E74E6] rounded-sm" />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-1 font-barlow whitespace-nowrap">
                  <span
                    className="text-[14px] sm:text-lg font-extrabold tracking-tight transition-colors"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {g.brandPart1}
                  </span>
                  <span className="text-[14px] sm:text-lg font-extrabold tracking-tight text-[#2EB2B6]">
                    {g.brandPart2}
                  </span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-[9.5px] font-mono-num tracking-wider uppercase whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A76F]" />
                  <span>SEBI RA: {g.sebiReg}</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Center: Clean Horizontal Nav Links (Multyfi Style with Active Bottom Indicator) */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;

              if (link.name === 'Research') {
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setIsServicesHovered(true)}
                    onMouseLeave={() => setIsServicesHovered(false)}
                  >
                    <button
                      type="button"
                      className={`pb-0.5 text-[14px] font-semibold flex items-center gap-1 border-b transition-colors cursor-pointer ${
                        isActive || isServicesHovered
                          ? 'text-[#0D9488] border-[#0D9488]'
                          : 'border-transparent hover:text-[#0D9488]'
                      }`}
                      style={!isActive && !isServicesHovered ? { color: 'var(--text-secondary)' } : undefined}
                      aria-expanded={isServicesHovered}
                      aria-haspopup="true"
                    >
                      <span>Research</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${isServicesHovered ? 'rotate-180 text-[#0D9488]' : ''}`}
                      />
                    </button>

                    <AnimatePresence>
                      {isServicesHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.97 }}
                          transition={{ duration: 0.16 }}
                          className="absolute top-full left-0 mt-3 w-80 p-2.5 rounded-2xl m-card z-50"
                        >
                          <div
                            className="px-3 py-2 border-b flex items-center justify-between"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                              Research Desks
                            </span>
                            <Link
                              to="/services"
                              onClick={() => setIsServicesHovered(false)}
                              className="text-[11px] font-semibold hover:text-[#0D9488] flex items-center gap-0.5"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              View All <ArrowUpRight size={11} />
                            </Link>
                          </div>

                          <div className="mt-1 space-y-1">
                            {services.length > 0 ? (
                              services.map((s) => (
                                <Link
                                  key={s.id}
                                  to={`/services/${s.id}`}
                                  onClick={() => setIsServicesHovered(false)}
                                  className="block p-2.5 rounded-xl transition-colors group hover:bg-[#2EB2B6]/10"
                                >
                                  <div className="flex items-center justify-between">
                                    <p
                                      className="text-xs font-bold group-hover:text-[#0D9488] transition-colors"
                                      style={{ color: 'var(--text-primary)' }}
                                    >
                                      {s.title}
                                    </p>
                                    <ArrowUpRight size={12} className="text-[#2EB2B6]" />
                                  </div>
                                  {s.shortDesc && (
                                    <p className="text-[11px] line-clamp-1 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                                      {s.shortDesc}
                                    </p>
                                  )}
                                </Link>
                              ))
                            ) : (
                              <Link
                                to="/services"
                                onClick={() => setIsServicesHovered(false)}
                                className="block p-3 text-xs font-semibold text-center hover:text-[#0D9488]"
                                style={{ color: 'var(--text-secondary)' }}
                              >
                                Explore Research Desks
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`pb-0.5 text-[14px] font-semibold border-b transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0D9488] border-[#0D9488]'
                      : 'border-transparent hover:text-[#0D9488]'
                  }`}
                  style={!isActive ? { color: 'var(--text-secondary)' } : undefined}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Compliance Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setIsPoliciesHovered(true)}
              onMouseLeave={() => setIsPoliciesHovered(false)}
            >
              <button
                type="button"
                className={`pb-0.5 text-[14px] font-semibold flex items-center gap-1 border-b transition-colors cursor-pointer ${
                  isPoliciesHovered
                    ? 'text-[#0D9488] border-[#0D9488]'
                    : 'border-transparent hover:text-[#0D9488]'
                }`}
                style={!isPoliciesHovered ? { color: 'var(--text-secondary)' } : undefined}
                aria-expanded={isPoliciesHovered}
                aria-haspopup="true"
              >
                <span>Compliance</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${isPoliciesHovered ? 'rotate-180 text-[#0D9488]' : ''}`}
                />
              </button>

              <AnimatePresence>
                {isPoliciesHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute top-full right-0 mt-3 w-64 p-2 rounded-2xl m-card z-50"
                  >
                    <div className="space-y-1">
                      {policyLinks.map((p, idx) => {
                        const Icon = p.icon;
                        return (
                          <Link
                            key={idx}
                            to={p.href}
                            onClick={() => setIsPoliciesHovered(false)}
                            className={`flex items-center gap-2.5 p-2 rounded-xl text-xs font-semibold transition-all ${
                              p.highlight
                                ? 'bg-[#2EB2B6]/12 text-[#0D9488] hover:bg-[#2EB2B6]/20 border border-[#2EB2B6]/30'
                                : 'hover:bg-[#2EB2B6]/10 hover:text-[#0D9488]'
                            }`}
                            style={!p.highlight ? { color: 'var(--text-secondary)' } : undefined}
                          >
                            <Icon size={14} className={p.highlight ? 'text-[#2EB2B6]' : 'opacity-70'} />
                            <span>{p.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right Actions: Theme Switch, Motion Toggle & Multyfi Teal CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Dark / Light Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="w-9 h-9 rounded-xl border transition-all cursor-pointer flex items-center justify-center hover:border-[#2EB2B6] shrink-0"
              style={{
                backgroundColor: 'var(--bg-paper)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={15} className="text-[#FFB900]" /> : <Moon size={15} className="text-[#45556C]" />}
            </button>

            {/* Accessibility Motion Toggle */}
            <button
              type="button"
              onClick={toggleAnimation}
              title={isPaused ? "Resume animations" : "Pause animations (WCAG)"}
              className="hidden sm:flex w-9 h-9 rounded-xl border transition-all cursor-pointer items-center justify-center hover:border-[#2EB2B6] shrink-0"
              style={{
                backgroundColor: 'var(--bg-paper)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
              aria-label={isPaused ? "Resume animations" : "Pause animations"}
            >
              {isPaused ? <Play size={15} /> : <Pause size={15} />}
            </button>

            {/* Primary Multyfi-Style Teal CTA Button */}
            <Link
              to={g.headerCtaLink || "/payment"}
              className="h-9 px-3 sm:px-4 rounded-[10px] md:rounded-[12px] bg-[#2EB2B6] hover:bg-[#279A9D] text-white font-bold text-[11.5px] sm:text-[13px] md:text-[13.5px] shadow-[0_4px_10px_rgba(46,178,182,0.28)] transition-all whitespace-nowrap cursor-pointer inline-flex items-center justify-center shrink-0"
            >
              <span className="sm:hidden">{compactCtaLabel}</span>
              <span className="hidden sm:inline">{fullCtaLabel}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop + Scrollable Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 bg-[#0F172B]/55 backdrop-blur-[2px] pointer-events-auto z-[101]"
              aria-hidden="true"
            />
            <motion.nav
              key="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden pointer-events-auto relative z-[102] px-2.5 sm:px-4 pt-2"
            >
              <div className="max-w-[1280px] mx-auto rounded-2xl sm:rounded-3xl m-card p-4 sm:p-5 max-h-[calc(100dvh-108px)] overflow-y-auto overscroll-contain">
                <div
                  className="flex items-center justify-between gap-2 pb-3 border-b"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#00A76F] shrink-0" />
                    <span className="text-[11px] font-mono-num text-[#0D9488] font-bold uppercase tracking-wider truncate">
                      SEBI RA: {g.sebiReg}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={toggleAnimation}
                    className="text-[11px] px-2.5 py-1 rounded-lg border flex items-center gap-1 cursor-pointer shrink-0 font-semibold"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {isPaused ? <Play size={12} /> : <Pause size={12} />}
                    <span>{isPaused ? "Play" : "Pause"}</span>
                  </button>
                </div>

                <div className="py-3 space-y-1">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        to={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isActive ? 'bg-[#2EB2B6]/12 text-[#0D9488]' : 'hover:bg-[#2EB2B6]/10'
                        }`}
                        style={!isActive ? { color: 'var(--text-primary)' } : undefined}
                      >
                        <span>{link.name}</span>
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#2EB2B6]" />}
                      </Link>
                    );
                  })}

                  <div className="pt-3 mt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    <p className="px-1 text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
                      Compliance &amp; Policies
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {policyLinks.map((p, idx) => {
                        const Icon = p.icon;
                        return (
                          <Link
                            key={idx}
                            to={p.href}
                            onClick={() => setIsOpen(false)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors flex items-center gap-1.5 min-w-0 ${
                              p.highlight
                                ? 'bg-[#2EB2B6]/10 border-[#2EB2B6]/35 text-[#0D9488]'
                                : 'hover:border-[#2EB2B6] hover:text-[#0D9488]'
                            }`}
                            style={!p.highlight ? { borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' } : undefined}
                          >
                            <Icon size={13} className="shrink-0 opacity-80" />
                            <span className="truncate">{p.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link
                      to={g.headerCtaLink || "/payment"}
                      onClick={() => setIsOpen(false)}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl m-btn-teal text-sm"
                    >
                      <CreditCard size={16} />
                      <span>{fullCtaLabel}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
