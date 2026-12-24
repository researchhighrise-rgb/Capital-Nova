import React from 'react';
import { Link } from 'react-router-dom';
import {
  Twitter,
  Linkedin,
  Youtube,
  Send,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Lock,
  ArrowUp,
  FileText,
  Check
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const Footer = () => {
  const { content } = useSiteContent();
  const g = content.global;
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    navigation: [
      { name: 'Home', href: '/' },
      { name: 'About Firm', href: '/about' },
      { name: 'Research Desks', href: '/services' },
      { name: 'Contact Strategists', href: '/contact' },
      { name: 'Pay / Activate', href: '/payment' },
    ],
    compliance: [
      { name: 'Investor Charter', href: '/investor' },
      { name: 'Complaints Matrix', href: '/complaints' },
      { name: 'KYC & Agreement', href: '/kyc' },
      { name: 'Fraud Alerts', href: '/alerts' },
      { name: 'Disclaimer', href: '/disclaimer' },
      { name: 'Refund Policy', href: '/refund' },
      { name: 'AML Policy', href: '/aml' },
      { name: 'Terms & Conditions', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
    ]
  };

  return (
    <footer className="bg-[#090B2B] text-[#CAD5E2] pt-16 pb-10 relative overflow-hidden">
      {/* Subtle Top Border Accent */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#2EB2B6]/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">

        {/* Top Grid: Multyfi-style 280px+ Identity Column + Multi-column Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/[0.08]">

          {/* Brand Info Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              {g.logoUrl ? (
                <img
                  src={g.logoUrl}
                  alt={`${g.brandPart1} ${g.brandPart2}`}
                  className="w-10 h-10 rounded-xl object-contain"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] p-[1.5px] shadow-md">
                  <div className="w-full h-full bg-[#090B2B] rounded-[10px] flex items-center justify-center">
                    <div className="flex items-end gap-1 h-5">
                      <span className="w-1 h-3 bg-[#2EB2B6] rounded-sm" />
                      <span className="w-1 h-5 bg-[#00A76F] rounded-sm" />
                      <span className="w-1 h-3.5 bg-[#6E74E6] rounded-sm" />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <span className="text-xl font-extrabold font-barlow tracking-tight text-white">
                  {g.brandPart1} <span className="text-[#2EB2B6]">{g.brandPart2}</span>
                </span>
                <p className="text-[10px] font-mono-num text-[#2EB2B6] uppercase tracking-widest">
                  SEBI Reg. Research Analyst • {g.sebiReg}
                </p>
              </div>
            </Link>

            <p className="text-[13.5px] text-[#62748E] leading-[1.75] max-w-sm">
              {g.footerDescription}
            </p>

            {/* Multyfi-Style Verification Glass Pill */}
            <div className="inline-flex items-center gap-3 bg-white/[0.05] border border-white/[0.08] rounded-2xl px-4 py-2.5">
              <div className="w-5 h-5 rounded-full bg-[#155dfc] flex items-center justify-center shrink-0">
                <Check size={11} className="text-white" strokeWidth={3} />
              </div>
              <div>
                <p className="text-[10px] leading-none text-[#62748E] font-semibold uppercase tracking-wider mb-1">
                  {g.footerBadgeLabel}
                </p>
                <p className="text-[11px] font-bold font-mono-num text-[#CAD5E2] leading-tight">
                  Reg No: {g.sebiReg} • BASL #{g.baslNo}
                </p>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-2 text-xs text-[#90A1B9] pt-1">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#2EB2B6]" />
                <span className="font-mono-num">{g.phonePrimary}{g.phoneSecondary ? ` / ${g.phoneSecondary}` : ''}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#2EB2B6]" />
                <span>{g.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-[#2EB2B6] shrink-0 mt-0.5" />
                <span>{g.address}</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { name: 'Twitter', icon: <Twitter size={15} />, href: g.twitterUrl || '#' },
                { name: 'LinkedIn', icon: <Linkedin size={15} />, href: g.linkedinUrl || '#' },
                { name: 'YouTube', icon: <Youtube size={15} />, href: g.youtubeUrl || '#' },
                { name: 'Telegram', icon: <Send size={15} />, href: g.telegramUrl || '#' },
              ].map((s, idx) => (
                <a
                  key={idx}
                  href={s.href}
                  aria-label={s.name}
                  className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-[#2EB2B6] hover:text-white border border-white/[0.08] flex items-center justify-center text-[#90A1B9] transition-all cursor-pointer"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Platform / Research Desks Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/[0.08] pb-2.5">
              Research Desks
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              {footerLinks.navigation.map((l, i) => (
                <li key={i}>
                  <Link
                    to={l.href}
                    className="text-[#90A1B9] hover:text-[#2EB2B6] transition-colors flex items-center justify-between group"
                  >
                    <span>{l.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Regulatory & Legal Links */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-[#FFB900] uppercase tracking-widest border-b border-white/[0.08] pb-2.5">
              Legal &amp; SEBI Disclosures
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px]">
              {footerLinks.compliance.map((l, i) => (
                <Link
                  key={i}
                  to={l.href}
                  className="text-[#90A1B9] hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-[#2EB2B6]" />
                  <span>{l.name}</span>
                </Link>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-1.5 mt-4">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#2EB2B6] uppercase tracking-wider">
                <ShieldCheck size={13} />
                <span>Statutory Credentials</span>
              </div>
              <p className="text-[11px] text-[#90A1B9] font-mono-num leading-relaxed">
                Registration No: <span className="text-white font-semibold">{g.sebiReg}</span> <br />
                BASL Membership No: <span className="text-white font-semibold">{g.baslNo}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Mandatory Statutory SEBI Risk Disclosure */}
        <div className="py-7 border-b border-white/[0.08] space-y-2.5">
          <div className="flex items-center gap-2 text-[11px] text-[#FFB900] uppercase tracking-wider font-bold">
            <FileText size={14} />
            <span>Disclaimer and Disclosures:</span>
          </div>

          <p className="text-[12px] text-[#62748E] leading-relaxed">
            {g.footerDisclosure}
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#62748E]">
          <div>
            © {currentYear} {g.copyrightText}
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#90A1B9]">
              <Lock size={12} className="text-[#00A76F]" /> SSL 256-Bit Encrypted
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-[#2EB2B6] hover:text-white border border-white/[0.08] text-[#CAD5E2] transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold"
              title="Back to Top"
            >
              <ArrowUp size={13} />
              <span>TOP</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;