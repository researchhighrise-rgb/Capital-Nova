import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const PageHero = ({ title, subtitle, backgroundImage, className = '' }) => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(x => x);

  return (
    <section
      className={`relative pt-32 pb-14 md:pt-40 md:pb-16 w-full overflow-hidden border-b m-section-default ${className}`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Multyfi Architectural Grid & Soft Multi-Point Radial Aura */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {backgroundImage && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.04] mix-blend-luminosity"
            style={{ backgroundImage: `url('${backgroundImage}')` }}
          />
        )}
        <div className="absolute inset-0 multyfi-hero-aura" />
        <div className="absolute inset-0 multyfi-grid opacity-55" />

        {/* Subtle Concentric Orbital Rings */}
        <div className="hidden md:block absolute -right-20 -top-24 w-[420px] h-[420px] rounded-full border border-[#2EB2B6]/15" />
        <div className="hidden md:block absolute right-8 top-4 w-[280px] h-[280px] rounded-full border border-[#FFB900]/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
          <Link to="/" className="hover:text-[#0D9488] transition-colors">Home</Link>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            const formatted = name.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
            return (
              <span key={name} className="flex items-center gap-2">
                <ChevronRight size={13} className="opacity-50" />
                {isLast ? (
                  <span className="text-[#0D9488] font-bold">{formatted}</span>
                ) : (
                  <Link to={routeTo} className="hover:text-[#0D9488] transition-colors">
                    {formatted}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        {/* Multyfi Lavender Pill Badge */}
        {subtitle && (
          <div
            className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm"
            style={{
              backgroundColor: 'var(--bg-pill-lavender)',
              color: '#0D9488',
              border: '1px solid rgba(46, 178, 182, 0.25)',
            }}
          >
            <Sparkles size={13} className="text-[#2EB2B6]" />
            <span>{subtitle}</span>
          </div>
        )}

        {/* Barlow 800 Display Heading */}
        <h1
          className="text-3xl sm:text-4xl md:text-[3rem] font-extrabold font-barlow tracking-[-0.025em] leading-[1.12] max-w-3xl"
          style={{ color: 'var(--text-primary)' }}
        >
          <Reveal delay={0.08}>
            {title}
          </Reveal>
        </h1>

      </div>
    </section>
  );
};

export default PageHero;
