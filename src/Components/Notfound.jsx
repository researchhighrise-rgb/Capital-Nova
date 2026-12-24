import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Home, Compass, AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen m-section-default flex flex-col justify-center items-center relative overflow-hidden px-6 py-24">
      <div className="absolute inset-0 multyfi-hero-aura pointer-events-none" />
      <div className="absolute inset-0 multyfi-grid opacity-50 pointer-events-none" />

      <div className="relative z-10 text-center max-w-xl m-card m-top-accent rounded-[28px] p-10 sm:p-12">
        <div className="mb-6 flex justify-center">
          <div className="p-4 rounded-2xl bg-[#2EB2B6]/10 border border-[#2EB2B6]/30 text-[#0D9488]">
            <AlertCircle size={40} strokeWidth={1.75} />
          </div>
        </div>

        <span className="text-xs font-mono-num uppercase tracking-widest text-[#2EB2B6] font-bold block mb-3">
          404 • Route Not Found
        </span>

        <h1 className="text-4xl sm:text-5xl font-extrabold font-barlow tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
          Market <span className="text-[#2EB2B6]">Halt</span>.
        </h1>

        <p className="text-sm sm:text-base leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
          The page you are looking for has been moved or delisted. Return to our primary dashboard or speak with our research desk.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 m-btn-teal px-7 py-3.5 rounded-[14px] text-sm"
          >
            <Home size={16} />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2 m-btn-ink px-7 py-3.5 rounded-[14px] text-sm"
          >
            <Compass size={16} />
            <span>Contact Support</span>
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t flex flex-wrap justify-center gap-5 text-xs font-semibold" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
          {[
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Research Desks', path: '/services' },
            { name: 'Contact', path: '/contact' }
          ].map((item) => (
            <Link key={item.name} to={item.path} className="hover:text-[#0D9488] transition-colors flex items-center gap-1">
              <span>{item.name}</span>
              <ArrowRight size={11} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotFound;
