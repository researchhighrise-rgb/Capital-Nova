import React from 'react';
import { ShieldCheck, Award, ExternalLink, Check } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

const TrustSection = () => {
  const { content } = useSiteContent();
  const t = content.trustSection;
  const g = content.global;
  const pillars = Array.isArray(t.pillars) ? t.pillars : [];
  return (
    <section className="py-16 md:py-20 m-section-paper relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

        {/* Section Header */}
        <div className="mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            <ShieldCheck size={14} />
            <span>{t.eyebrow}</span>
          </div>

          <h2
            className="text-2xl sm:text-3xl md:text-[40px] font-extrabold font-barlow tracking-[-0.02em]"
            style={{ color: 'var(--text-primary)' }}
          >
            {t.headingStart} <span className="text-[#2EB2B6]">{t.headingHighlight}</span>
          </h2>

          <p className="text-sm sm:text-base max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t.subtitle}
          </p>
        </div>

        {/* Multyfi Elevated Certification Card */}
        <div className="mx-auto max-w-3xl">
          <div className="relative m-card m-top-accent rounded-[28px] p-7 sm:p-11 overflow-hidden">
            <ShieldCheck className="absolute -right-8 -bottom-8 opacity-[0.04] w-72 h-72 pointer-events-none -rotate-12 text-[#2EB2B6]" />

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#FFB900] to-[#F59E0B] rounded-2xl flex items-center justify-center text-[#0F172B] shadow-[0_10px_24px_rgba(245,158,11,0.3)] mb-5">
                <Award size={36} strokeWidth={2.2} />
              </div>

              <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#0D9488] mb-1.5">
                {t.certEyebrow}
              </span>

              <h3 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight mb-2" style={{ color: 'var(--text-primary)' }}>
                {t.certTitle}
              </h3>

              <p className="text-xs sm:text-sm max-w-md mb-7" style={{ color: 'var(--text-muted)' }}>
                {t.certDesc}
              </p>

              {/* Registration Blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-7">
                <div className="p-5 rounded-2xl m-card-ice flex flex-col items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
                    SEBI Registration No.
                  </span>
                  <span className="text-xl sm:text-2xl font-mono-num font-extrabold text-[#0D9488] tracking-wider">
                    {g.sebiReg}
                  </span>
                </div>

                <div className="p-5 rounded-2xl m-card-ice flex flex-col items-center">
                  <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
                    BASL Membership Enrolment
                  </span>
                  <span className="text-xl sm:text-2xl font-mono-num font-extrabold text-[#B76E00] tracking-wider">
                    # {g.baslNo}
                  </span>
                </div>
              </div>

              {/* Four Pillars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mb-7 text-left">
                {pillars.map((item, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl border"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold mb-0.5" style={{ color: 'var(--text-primary)' }}>
                      <Check size={14} className="text-[#00A76F] shrink-0" />
                      <span>{item.text}</span>
                    </div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{item.sub}</div>
                  </div>
                ))}
              </div>

              <a
                href={t.verifyBtnUrl || "https://www.sebi.gov.in"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[14px] m-btn-ink text-xs uppercase tracking-wider"
              >
                <span>{t.verifyBtnText}</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustSection;
