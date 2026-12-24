import React from 'react';
import PageHero from '../Components/PageHero';
import { ShieldAlert, Fingerprint, Search, FileWarning } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const AMLPolicy = () => {
  const { content } = useSiteContent();
  const a = content.aml;

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={a.heroTitle}
        subtitle={a.heroSubtitle}
        backgroundImage={a.heroImage}
      />

      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* CARD 1 */}
            <div className="lg:col-span-8 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <ShieldAlert size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-1.5 font-bold">Regulatory Framework</h3>
              <h4 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
                PMLA 2002 Compliance
              </h4>
              <div className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {(Array.isArray(a.frameworkParagraphs) ? a.frameworkParagraphs : []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* CARD 2 */}
            <div className="lg:col-span-4 p-7 m-card-soft rounded-[24px] flex flex-col justify-between">
              <div>
                <Fingerprint size={26} className="text-[#0D9488] mb-5" />
                <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                  Client Identification
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  {a.cddDesc}
                </p>
              </div>
              <div className="p-3.5 m-card-ice rounded-xl text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {a.cddNote}
              </div>
            </div>

            {/* CARD 3 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#FFAB00]/12 border border-[#FFAB00]/30 rounded-xl flex items-center justify-center text-[#B76E00] mb-5">
                <Search size={20} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Transaction Monitoring
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>{a.monitoringText}</p>
                <p className="text-[#B76E00] font-bold">
                  {a.monitoringWarning}
                </p>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#0C68E9]/10 border border-[#0C68E9]/25 rounded-xl flex items-center justify-center text-[#0C68E9] mb-5">
                <FileWarning size={20} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Statutory Record Retention
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>{a.retentionText}</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default AMLPolicy;
