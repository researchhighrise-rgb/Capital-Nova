import React from 'react';
import PageHero from '../Components/PageHero';
import { AlertTriangle, ShieldCheck, FileText, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteContent } from '../context/SiteContentContext';

const Disclaimer = () => {
  const { content } = useSiteContent();
  const d = content.disclaimer;
  const g = content.global;

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={d.heroTitle}
        subtitle={d.heroSubtitle}
        backgroundImage={d.heroImage}
      />

      <section className="pb-16 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

            {/* CARD 1 */}
            <div className="lg:col-span-8 p-7 sm:p-10 m-card m-top-accent rounded-[28px]">
              <ShieldCheck size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-1.5 font-bold">SEBI Registration</h3>
              <h4 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
                {d.entityName}
              </h4>
              <div className="space-y-3.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <p>
                  {d.registrationText}{' '}
                  <span className="text-[#0D9488] font-mono-num font-bold">SEBI Registration No: {g.sebiReg}</span>.
                </p>
                <p>
                  {d.bseText}{' '}
                  <span className="text-[#B76E00] font-mono-num font-bold">BSE Enlistment No: {g.bseEnlistment}</span> and BASL Membership No:{' '}
                  <span className="font-mono-num font-bold" style={{ color: 'var(--text-primary)' }}>{g.baslNo}</span>.
                </p>
                <p>
                  {d.debarredText}
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="lg:col-span-4 p-7 m-card-ice rounded-[24px] flex flex-col justify-between">
              <div>
                <FileText size={26} className="text-[#0D9488] mb-5" />
                <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                  Terms &amp; Conditions
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  {d.termsSummary}
                </p>
              </div>
              <Link to="/terms" className="w-full py-3 rounded-[14px] m-btn-teal text-xs text-center">
                Review Terms Document
              </Link>
            </div>

            {/* CARD 3 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-xl flex items-center justify-center text-[#0D9488] mb-5">
                <Globe size={20} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Research Dissemination
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {(Array.isArray(d.disseminationParagraphs) ? d.disseminationParagraphs : []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* CARD 4 */}
            <div className="lg:col-span-6 p-7 m-card-soft rounded-[24px]">
              <div className="w-11 h-11 bg-[#FF5630]/12 border border-[#FF5630]/25 rounded-xl flex items-center justify-center text-[#FF5630] mb-5">
                <AlertTriangle size={20} />
              </div>
              <h4 className="text-xl font-extrabold font-barlow mb-3" style={{ color: 'var(--text-primary)' }}>
                Market Volatility &amp; Loss Risks
              </h4>
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {(Array.isArray(d.riskParagraphs) ? d.riskParagraphs : []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <p className="text-[#FF5630] font-bold">
                  {d.liabilityNote}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default Disclaimer;
