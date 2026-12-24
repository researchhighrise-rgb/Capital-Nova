import React from 'react';
import PageHero from '../Components/PageHero';
import { ShieldCheck, UserCheck, AlertOctagon, Info } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const TERM_CARD_STYLES = [
  { wrap: "bg-[#FF5630]/[0.08] border border-[#FF5630]/25", title: "text-[#FF5630]" },
  { wrap: "bg-[#FFAB00]/[0.08] border border-[#FFAB00]/30", title: "text-[#B76E00]" },
  { wrap: "bg-[#00A76F]/[0.08] border border-[#00A76F]/25", title: "text-[#00A76F]" },
];

const TermsAndConditions = () => {
  const { content } = useSiteContent();
  const t = content.terms;

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={t.heroTitle}
        subtitle={t.heroSubtitle}
        backgroundImage={t.heroImage}
      />

      <section className="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Disciplinary History */}
          <div className="lg:col-span-8 p-7 sm:p-9 m-card m-top-accent rounded-[28px]">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-3 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-xl text-[#0D9488]">
                <ShieldCheck size={22} />
              </div>
              <h2 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                Disciplinary History
              </h2>
            </div>
            <div className="space-y-4 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {(Array.isArray(t.disciplinaryParagraphs) ? t.disciplinaryParagraphs : []).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          {/* Details of Associates */}
          <div className="lg:col-span-4 p-7 sm:p-9 m-card-ice rounded-[28px] relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <UserCheck size={22} className="text-[#0D9488]" />
                <h2 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  Associates
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {t.associatesText}{' '}
                <span className="text-[#0D9488] font-extrabold text-lg block mt-2">{t.associatesHighlight}</span>
              </p>
            </div>
          </div>

          {/* Regulatory Disclosures */}
          <div className="lg:col-span-12 p-7 sm:p-10 m-card rounded-[28px]">
            <div className="flex items-center gap-3 mb-7">
              <div className="p-3 bg-[#0C68E9]/10 border border-[#0C68E9]/25 rounded-xl text-[#0C68E9]">
                <Info size={22} />
              </div>
              <h2 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                Regulatory Disclosures
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
              {(Array.isArray(t.disclosures) ? t.disclosures : []).map((text, i) => (
                <div key={i} className="flex gap-3.5 items-start border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="w-2 h-2 rounded-full bg-[#2EB2B6] mt-1.5 shrink-0" />
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Most Important Terms */}
          <div className="lg:col-span-12 space-y-5 pt-4">
            <div className="flex items-center gap-3 px-1">
              <AlertOctagon className="text-[#FFB900]" />
              <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Most Important Terms
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {(Array.isArray(t.importantTerms) ? t.importantTerms : []).map((item, i) => {
                const st = TERM_CARD_STYLES[i % TERM_CARD_STYLES.length];
                return (
                  <div key={i} className={`p-6 ${st.wrap} rounded-[22px]`}>
                    <h4 className={`text-base font-extrabold font-barlow ${st.title} mb-2`}>{item.title}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
};

export default TermsAndConditions;
