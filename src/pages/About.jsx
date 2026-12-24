import React from 'react';
import PageHero from '../Components/PageHero';
import {
  ShieldCheck, TrendingUp, Target, Zap,
  Search, PieChart, Activity, Lock, Cpu
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const PHILOSOPHY_ICONS = [Lock, Zap, Target, Activity];
const PROCESS_ICONS = [Search, Cpu, PieChart, TrendingUp];

const About = () => {
  const { content } = useSiteContent();
  const a = content.aboutPage;
  const philosophyPoints = Array.isArray(a.philosophyPoints) ? a.philosophyPoints : [];
  const processSteps = Array.isArray(a.processSteps) ? a.processSteps : [];

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={a.heroTitle}
        subtitle={a.heroSubtitle}
        backgroundImage={a.heroImage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-20">

        {/* Core Narrative */}
        <section className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              <ShieldCheck size={14} />
              <span>{a.eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold font-barlow tracking-tight leading-[1.15]" style={{ color: 'var(--text-primary)' }}>
              {a.headingStart}{' '}
              <span className="text-[#2EB2B6]">{a.headingHighlight}</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {a.narrative}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl m-card-ice">
                <div className="text-2xl font-extrabold font-barlow text-[#0D9488]">{a.stat1Value}</div>
                <div className="text-xs font-medium mt-1" style={{ color: 'var(--text-muted)' }}>
                  {a.stat1Label}
                </div>
              </div>
              <div className="p-5 rounded-2xl m-card-ice">
                <div className="text-2xl font-extrabold font-barlow text-[#00A76F]">{a.stat2Value}</div>
                <div className="text-xs font-medium mt-1" style={{ color: 'var(--text-muted)' }}>
                  {a.stat2Label}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[28px] m-card m-top-accent p-2.5 overflow-hidden">
              <img
                src={a.analystImage}
                alt={a.analystRole}
                className="w-full aspect-square object-cover rounded-[22px]"
              />
              <div
                className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl backdrop-blur-md border shadow-lg"
                style={{
                  backgroundColor: 'var(--bg-header)',
                  borderColor: 'var(--border-card)',
                }}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488] block mb-0.5">
                  {a.analystRole}
                </span>
                <h4 className="text-lg font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  {a.analystName}
                </h4>
                <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  {a.analystSub}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Pillars of Philosophy */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Core Principles
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              {a.philosophyTitle}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {a.philosophySubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {philosophyPoints.map((item, i) => {
              const Icon = PHILOSOPHY_ICONS[i % PHILOSOPHY_ICONS.length];
              return (
                <div key={i} className="p-6 rounded-[20px] m-card-soft group">
                  <div className="w-12 h-12 rounded-2xl bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 text-[#0D9488] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon size={22} />
                  </div>
                  <h4 className="text-base font-extrabold font-barlow mb-2" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4-Step Systematic Process */}
        <section className="p-7 sm:p-11 rounded-[28px] m-card m-top-accent space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              Structured Methodology
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              {a.processTitle}
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {a.processSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((step, idx) => {
              const Icon = PROCESS_ICONS[idx % PROCESS_ICONS.length];
              return (
                <div key={idx} className="p-5 rounded-2xl m-card-ice relative">
                  <div className="text-2xl font-mono-num font-extrabold text-[#2EB2B6]/40 mb-3">
                    {step.num}
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] text-white flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <h4 className="text-base font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                    {step.title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
};

export default About;
