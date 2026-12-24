import React from 'react';
import { TrendingUp, TrendingDown, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const MarketTicker = () => {
  const { content } = useSiteContent();
  const g = content.global;
  const tickerItems = Array.isArray(g.tickerItems) ? g.tickerItems : [];

  return (
    <div
      className="w-full border-b text-[11px] sm:text-xs font-mono-num py-1 sm:py-1.5 overflow-hidden select-none relative z-30 transition-colors"
      style={{
        backgroundColor: 'var(--bg-paper)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-secondary)',
      }}
    >
      <div className="flex items-center">
        {/* Live Telemetry Pill on Left */}
        <div
          className="hidden md:flex items-center gap-2 px-3.5 py-0.5 border-r shrink-0 z-10"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A76F] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00A76F]" />
          </span>
          <span className="text-[10px] font-bold tracking-wider text-[#0D9488] uppercase">
            {g.tickerLabel || "NSE/BSE LIVE"}
          </span>
        </div>

        {/* Marquee Ticker */}
        <div className="flex-1 overflow-hidden relative">
          <div className="animate-ticker flex items-center gap-5 sm:gap-8">
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 shrink-0">
                <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                  {item.symbol}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{item.value}</span>
                <span
                  className={`inline-flex items-center gap-0.5 font-bold ${
                    item.up ? 'text-[#00A76F]' : 'text-[#FF5630]'
                  }`}
                >
                  {item.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {item.pct}
                </span>
                <span className="opacity-30 ml-3">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* SEBI Registration Tag Fixed on Right */}
        <div
          className="hidden lg:flex items-center gap-1.5 px-3.5 py-0.5 border-l shrink-0 z-10 text-[10px] font-semibold text-[#0D9488]"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <ShieldCheck size={13} className="text-[#2EB2B6]" />
          <span>SEBI RA: {g.sebiReg}</span>
        </div>
      </div>
    </div>
  );
};

export default MarketTicker;
