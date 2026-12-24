import React from 'react';
import PageHero from '../Components/PageHero';
import {
  Shield, Target, Eye, Briefcase,
  Scale, MessageSquare, CheckCircle2, XCircle
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const LEVEL_STYLES = [
  { badgeCls: "text-[#0D9488] bg-[#2EB2B6]/12", icon: MessageSquare, iconCls: "text-[#2EB2B6]", cardCls: "m-card-soft" },
  { badgeCls: "text-[#6E74E6] bg-[#6E74E6]/12", icon: Scale, iconCls: "text-[#6E74E6]", cardCls: "m-card-soft" },
  { badgeCls: "text-[#00A76F] bg-[#00A76F]/12", icon: Shield, iconCls: "text-[#00A76F]", cardCls: "m-card-ice border-2 border-[#2EB2B6]" },
];

const InvestorCharter = () => {
  const { content } = useSiteContent();
  const ic = content.investorCharter;

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={ic.heroTitle}
        subtitle={ic.heroSubtitle}
        backgroundImage={ic.heroImage}
      />

      {/* 1. Vision & Mission Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <div className="p-8 sm:p-10 rounded-[28px] m-card m-top-accent relative overflow-hidden">
              <Eye size={30} className="text-[#2EB2B6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#0D9488] mb-2 font-bold">Our Vision</h3>
              <p className="text-2xl font-extrabold font-barlow leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {ic.vision}
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-[28px] m-card m-top-accent relative overflow-hidden">
              <Target size={30} className="text-[#6E74E6] mb-5" />
              <h3 className="text-xs uppercase tracking-widest text-[#6E74E6] mb-2 font-bold">Our Mission</h3>
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {ic.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS TRANSACTED & SERVICES PROVIDED */}
      <section className="py-16 m-section-subtle border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <p className="text-xs font-bold tracking-widest text-[#0D9488] uppercase">Section B</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                Business <span className="text-[#2EB2B6]">Transacted</span>
              </h2>
              <p className="text-sm max-w-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {ic.businessSubtitle}
              </p>

              <div className="p-5 m-card-ice rounded-2xl flex gap-4 items-center">
                <div className="w-11 h-11 bg-[#2EB2B6]/15 border border-[#2EB2B6]/30 rounded-xl flex items-center justify-center text-[#0D9488] shrink-0">
                  <Briefcase size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Strictly Independent</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Unbiased, objective data views on Indian securities.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {(Array.isArray(ic.businessItems) ? ic.businessItems : []).map((text, idx) => (
                <div key={idx} className="p-4 m-card-soft rounded-2xl flex gap-3.5 items-start">
                  <span className="text-[#0D9488] font-mono-num font-bold text-xs shrink-0 mt-0.5">{String(idx + 1).padStart(2, '0')}.</span>
                  <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <hr className="my-16" style={{ borderColor: 'var(--border-subtle)' }} />

          {/* Services Provided Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              <p className="text-xs font-bold tracking-widest text-[#0D9488] uppercase">Section C</p>
              <h2 className="text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                Services Provided
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Outlining operational standards for seamless client onboarding and strictly fair statutory disclosures.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 m-card-soft rounded-3xl md:col-span-2 space-y-3">
                <h4 className="font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <div className="w-2 h-2 rounded-full bg-[#2EB2B6]" /> Client Onboarding Protocols
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {(Array.isArray(ic.onboardingItems) ? ic.onboardingItems : []).map((item, idx) => (
                    <li key={idx} className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-[#00A76F] shrink-0 mt-0.5" /> {item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 m-card-soft rounded-3xl md:col-span-2 space-y-3">
                <h4 className="font-bold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <div className="w-2 h-2 rounded-full bg-[#2EB2B6]" /> Disclosures &amp; Ethics
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {(Array.isArray(ic.ethicsItems) ? ic.ethicsItems : []).map((item, idx) => (
                    <p key={idx} className="flex gap-2 items-start"><CheckCircle2 size={15} className="text-[#00A76F] shrink-0 mt-0.5" /> {item}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. GRIEVANCE REDRESSAL MECHANISM */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <p className="text-xs font-bold tracking-widest text-[#0D9488] uppercase">Section D</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              Grievance Redressal Mechanism
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              We resolve any discrepancies promptly. If a query arises, here are the structured statutory steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(Array.isArray(ic.levels) ? ic.levels : []).map((lvl, idx) => {
              const st = LEVEL_STYLES[idx % LEVEL_STYLES.length];
              const Icon = st.icon;
              return (
                <div key={idx} className={`p-7 ${st.cardCls} rounded-3xl`}>
                  <span className={`text-[11px] font-bold ${st.badgeCls} px-3 py-1 rounded-full mb-4 inline-block`}>{lvl.badge}</span>
                  <Icon className={`${st.iconCls} mb-4`} size={24} />
                  <h4 className="text-lg font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>{lvl.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: idx === 2 ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                    {lvl.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. RIGHTS & DO'S & DON'TS */}
      <section className="py-16 m-section-subtle border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#0D9488] uppercase mb-1">Section E</p>
                <h3 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>Rights of Investors</h3>
              </div>

              <div className="space-y-2.5">
                {(Array.isArray(ic.rights) ? ic.rights : []).map((right, idx) => (
                  <div key={idx} className="flex gap-3 items-center p-3.5 m-card-soft rounded-xl text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={16} className="text-[#2EB2B6] shrink-0" />
                    <span>{right}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#0D9488] uppercase mb-1">Section F</p>
                <h3 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>Do&apos;s &amp; Don&apos;ts</h3>
              </div>

              <div className="p-6 rounded-3xl bg-[#00A76F]/[0.08] border border-[#00A76F]/25 space-y-3">
                <h4 className="font-bold text-[#00A76F] text-sm">The Do&apos;s</h4>
                <ul className="space-y-2 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {(Array.isArray(ic.dos) ? ic.dos : []).map((item, idx) => (
                    <li key={idx} className="flex gap-2 items-start"><CheckCircle2 size={14} className="text-[#00A76F] shrink-0 mt-0.5" /> {item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-3xl bg-[#FF5630]/[0.08] border border-[#FF5630]/25 space-y-3">
                <h4 className="font-bold text-[#FF5630] text-sm">The Don&apos;ts</h4>
                <ul className="space-y-2 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {(Array.isArray(ic.donts) ? ic.donts : []).map((item, idx) => (
                    <li key={idx} className="flex gap-2 items-start"><XCircle size={14} className="text-[#FF5630] shrink-0 mt-0.5" /> {item}</li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default InvestorCharter;
