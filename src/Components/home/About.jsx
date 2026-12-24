import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, Award, Target, CheckCircle2,
  XCircle, ArrowRight, Cpu, Activity
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

const PILLAR_ICONS = [Target, Activity, ShieldCheck];

const About = () => {
  const { content } = useSiteContent();
  const a = content.aboutHome;
  const comparisonData = Array.isArray(a.comparisonRows) ? a.comparisonRows : [];
  const tags = Array.isArray(a.dossierTags) ? a.dossierTags : [];
  const pillars = Array.isArray(a.pillars) ? a.pillars : [];

  return (
    <section id="about" className="py-16 md:py-20 m-section-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            <Cpu size={14} />
            <span>{a.eyebrow}</span>
          </div>

          <h2
            className="text-2xl sm:text-3xl md:text-[40px] font-extrabold font-barlow tracking-[-0.02em] leading-[1.2]"
            style={{ color: 'var(--text-primary)' }}
          >
            {a.headingStart}{' '}
            <span className="text-[#2EB2B6]">{a.headingHighlight}</span>
          </h2>

          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {a.subtitle}
          </p>
        </div>

        {/* Multyfi-Style Comparison Matrix Card */}
        <div className="mb-14 rounded-[28px] m-card m-top-accent p-6 sm:p-9">
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 mb-6 border-b gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D9488] block mb-1">
                {a.matrixEyebrow}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                {a.matrixTitle}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A76F]/10 border border-[#00A76F]/25 text-[#00A76F] text-xs font-bold shrink-0">
              <ShieldCheck size={15} />
              <span>{a.matrixBadge}</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                  <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Trading Dimension
                  </th>
                  <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-[#FF5630] bg-[#FF5630]/[0.06] rounded-tl-xl">
                    Common Retail Habit
                  </th>
                  <th className="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-[#0D9488] bg-[#2EB2B6]/[0.10] rounded-tr-xl">
                    Capital Nova Framework
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm" style={{ borderColor: 'var(--border-subtle)' }}>
                {comparisonData.map((row, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-[#2EB2B6]/[0.04]" style={{ borderColor: 'var(--border-subtle)' }}>
                    <td className="py-4 px-4 font-bold text-xs sm:text-sm" style={{ color: 'var(--text-primary)' }}>
                      {row.parameter}
                    </td>
                    <td className="py-4 px-4 bg-[#FF5630]/[0.03]" style={{ color: 'var(--text-muted)' }}>
                      <div className="flex items-center gap-2">
                        <XCircle size={16} className="text-[#FF5630] shrink-0" />
                        <span>{row.retail}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-semibold bg-[#2EB2B6]/[0.06]" style={{ color: 'var(--text-primary)' }}>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#00A76F] shrink-0" />
                        <span>{row.firm}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Analyst Dossier + Ice-Cyan Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Dossier Card */}
          <div className="lg:col-span-7 rounded-[28px] m-card m-top-accent p-7 sm:p-9">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] p-[1.5px] shadow-md">
                  <div className="w-full h-full bg-[#0F172B] rounded-[14px] flex items-center justify-center text-[#2EB2B6]">
                    <Award size={28} />
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-bold font-mono-num uppercase tracking-wider text-[#0D9488] block">
                    {a.dossierBadge}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                    {a.dossierTitle}
                  </h4>
                  <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                    {a.dossierRole}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {a.dossierDesc}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                {tags.map((tag, i) => {
                  const tagColors = ['text-[#0D9488]', 'text-[#00A76F]', 'text-[#F59E0B]'];
                  return (
                    <div
                      key={i}
                      className={`p-3.5 rounded-2xl border ${i === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
                      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className={`text-xs font-bold ${tagColors[i % tagColors.length]}`}>{tag.title}</div>
                      <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{tag.sub}</div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#0D9488] hover:underline"
                >
                  <span>{a.dossierLinkText}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Core Analytical Pillars (Multyfi Ice-Cyan Cards) */}
          <div className="lg:col-span-5 space-y-4">
            {pillars.map((pillar, i) => {
              const Icon = PILLAR_ICONS[i % PILLAR_ICONS.length];
              return (
                <div key={i} className="p-5 rounded-[18px] m-card-ice group">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#2EB2B6] to-[#0D9488] text-white shrink-0 shadow-sm">
                      <Icon size={19} />
                    </div>
                    <div>
                      <h5 className="text-sm font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                        {pillar.title}
                      </h5>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
