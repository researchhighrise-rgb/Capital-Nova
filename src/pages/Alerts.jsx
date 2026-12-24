import React from 'react';
import { AlertTriangle, ShieldAlert, ShieldCheck, Mail, Phone, MessageSquare, AlertCircle, Info } from 'lucide-react';
import PageHero from '../Components/PageHero';
import { useSiteContent } from '../context/SiteContentContext';

const STEP_ICONS = [
  <MessageSquare className="text-[#0D9488]" />,
  <ShieldAlert className="text-[#B76E00]" />,
  <AlertCircle className="text-[#FF5630]" />,
];

const Alerts = () => {
  const { content } = useSiteContent();
  const al = content.alerts;
  const g = content.global;
  const points = (Array.isArray(al.protectionSteps) ? al.protectionSteps : []).map((step, i) => ({
    ...step,
    icon: STEP_ICONS[i % STEP_ICONS.length],
  }));

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={al.heroTitle}
        subtitle={al.heroSubtitle}
        backgroundImage={al.heroImage}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-10">

        {/* Main Warning Card */}
        <div className="bg-[#FF5630]/[0.06] border border-[#FF5630]/30 rounded-[28px] p-7 sm:p-11 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none text-[#FF5630]">
            <AlertTriangle size={160} />
          </div>

          <div className="relative z-10 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF5630]/12 border border-[#FF5630]/30 text-[#FF5630] text-xs font-bold uppercase tracking-wider">
              <ShieldAlert size={14} /> {al.noticeBadge}
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {al.heading}
            </h2>

            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {(Array.isArray(al.bodyParagraphs) ? al.bodyParagraphs : []).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <div className="border-l-4 border-[#2EB2B6] pl-4 py-3 text-xs sm:text-sm font-medium rounded-r-xl" style={{ backgroundColor: 'var(--bg-paper)', color: 'var(--text-primary)' }}>
                &ldquo;{al.quote}&rdquo;
              </div>
            </div>
          </div>
        </div>

        {/* Protection Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {points.map((point, i) => (
            <div key={i} className="m-card-soft rounded-[22px] p-6 sm:p-7">
              <div
                className="w-12 h-12 rounded-2xl border flex items-center justify-center mb-5"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              >
                {point.icon}
              </div>
              <h3 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                {point.title}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {point.description}
              </p>
            </div>
          ))}
        </div>

        {/* Report Section */}
        <div className="m-card m-top-accent rounded-[28px] p-7 sm:p-11 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="w-14 h-14 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-2xl flex items-center justify-center text-[#0D9488] mx-auto">
              <ShieldCheck size={28} />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                {al.reportTitle}
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {al.reportDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl m-card-ice flex flex-col items-center gap-1">
                <Phone size={18} className="text-[#0D9488]" />
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Compliance Hotline</p>
                <p className="text-sm font-mono-num font-bold" style={{ color: 'var(--text-primary)' }}>{g.phonePrimary}</p>
              </div>
              <div className="p-4 rounded-2xl m-card-ice flex flex-col items-center gap-1">
                <Mail size={18} className="text-[#0D9488]" />
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Official Support</p>
                <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{g.email}</p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFB900]/12 border border-[#FFB900]/30 text-[#B76E00] text-xs font-bold">
              <Info size={15} />
              <span>{al.verifyNote}</span>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
};

export default Alerts;
