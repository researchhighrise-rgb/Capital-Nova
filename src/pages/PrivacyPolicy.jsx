import React from 'react';
import PageHero from '../Components/PageHero';
import { ShieldCheck, Lock } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const PrivacyPolicy = () => {
  const { content } = useSiteContent();
  const pr = content.privacy;

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={pr.heroTitle}
        subtitle={pr.heroSubtitle}
        backgroundImage={pr.heroImage}
      />

      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* CARD 1 */}
            <div className="lg:col-span-7 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <Lock size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-1.5 font-bold">Data Privacy Guarantee</h3>
              <h4 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
                Zero Selling or Sharing of Personal Data
              </h4>
              <div className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {(Array.isArray(pr.commitmentParagraphs) ? pr.commitmentParagraphs : []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* CARD 2 */}
            <div className="lg:col-span-5 p-7 m-card-soft rounded-[24px] flex flex-col justify-between">
              <div>
                <ShieldCheck size={28} className="text-[#00A76F] mb-5" />
                <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                  {pr.securityTitle}
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  {pr.securityDesc}
                </p>
              </div>
              <div className="p-3.5 m-card-ice rounded-xl text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {pr.securityNote}
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
