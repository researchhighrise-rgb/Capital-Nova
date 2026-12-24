import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ShieldCheck, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

const RiskCalculator = () => {
  const { content } = useSiteContent();
  const rc = content.riskCalculator;
  const minCap = Number(rc.minCapital) || 25000;
  const maxCap = Number(rc.maxCapital) || 1000000;
  const stepCap = Number(rc.stepCapital) || 25000;
  const [capital, setCapital] = useState(Number(rc.defaultCapital) || 150000);
  const [riskPercent, setRiskPercent] = useState(2);

  const maxRiskPerTrade = Math.round(capital * (riskPercent / 100));
  const targetProfit = Math.round(maxRiskPerTrade * 2.4);

  const getRecommendation = () => {
    if (capital < 100000) {
      return {
        title: "Index Options Precision",
        desc: "Designed for lean capital deployment with predefined stop-loss and high intraday liquidity.",
        frequency: "1-2 calls / day",
        holding: "Intraday (Exit before 3:15 PM)",
        idealFor: "Retail Derivative Traders"
      };
    } else if (capital <= 350000) {
      return {
        title: "Dual Alpha: Index + Stock Derivatives",
        desc: "Balanced derivative allocation capturing breakout momentum in Nifty/BankNifty and large-cap stock options.",
        frequency: "2-3 calls / day",
        holding: "Intraday & Overnight Momentum",
        idealFor: "Active Derivative Traders"
      };
    } else {
      return {
        title: "Institutional Wealth & Equity Cash",
        desc: "Comprehensive delivery, positional swing setups and derivative hedging for maximum portfolio compounding.",
        frequency: "4-6 high-alpha calls / week",
        holding: "3 Days to 3 Weeks",
        idealFor: "High Net-Worth Investors (HNI)"
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    /* Signature Multyfi Dark Spotlight Section (#10181F with Teal Radial Spotlight) */
    <section
      className="py-16 md:py-20 relative overflow-hidden text-[#E7EEF0]"
      style={{
        backgroundColor: '#10181F',
        backgroundImage: 'radial-gradient(ellipse 70% 42% at 50% -6%, rgba(94, 184, 182, 0.18), transparent 60%)',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#182228] border border-[#94AFB4]/20 text-[#5EB8B6] text-xs font-bold uppercase tracking-wider">
            <Calculator size={14} />
            <span>{rc.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold font-barlow text-white tracking-tight leading-tight">
            {rc.headingStart} <span className="text-[#2EB2B6]">{rc.headingHighlight}</span> {rc.headingEnd}
          </h2>

          <p className="text-[#94AFB4] text-sm sm:text-base leading-relaxed">
            {rc.subtitle}
          </p>
        </div>

        {/* Multyfi Dark Spotlight Elevated Panel */}
        <div className="max-w-5xl mx-auto rounded-[28px] bg-[#182228] border border-[#94AFB4]/15 p-6 sm:p-10 shadow-[0_24px_48px_rgba(0,0,0,0.38)] m-top-accent">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Left Controls */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="capital-slider" className="text-xs text-[#CBD5E1] uppercase tracking-wider font-bold">
                    Deployable Trading Capital
                  </label>
                  <span className="text-2xl font-extrabold font-mono-num text-[#2EB2B6]">
                    ₹{capital.toLocaleString('en-IN')}
                  </span>
                </div>

                <input
                  id="capital-slider"
                  type="range"
                  min={minCap}
                  max={maxCap}
                  step={stepCap}
                  value={Math.min(maxCap, Math.max(minCap, capital))}
                  onChange={(e) => setCapital(Number(e.target.value))}
                  className="w-full h-2 bg-[#10181F] rounded-lg appearance-none cursor-pointer accent-[#2EB2B6]"
                />

                <div className="flex justify-between text-[11px] font-mono-num text-[#94AFB4]">
                  <span>₹{minCap.toLocaleString('en-IN')} (Min)</span>
                  <span>₹{Math.round((minCap + maxCap) / 2).toLocaleString('en-IN')}</span>
                  <span>₹{maxCap.toLocaleString('en-IN')}+ (HNI)</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs text-[#CBD5E1] uppercase tracking-wider font-bold block">
                  Risk Appetite Per Setup
                </label>

                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { pct: 1, label: "Conservative", tag: "1% Risk" },
                    { pct: 2, label: "Disciplined", tag: "2% Risk" },
                    { pct: 3, label: "Aggressive", tag: "3% Risk" }
                  ].map((item) => (
                    <button
                      key={item.pct}
                      type="button"
                      onClick={() => setRiskPercent(item.pct)}
                      className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                        riskPercent === item.pct
                          ? 'bg-[#2EB2B6]/15 border-[#2EB2B6] text-white'
                          : 'bg-[#10181F]/60 border-[#94AFB4]/15 text-[#94AFB4] hover:text-white'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[11px] font-mono-num text-[#2EB2B6] font-bold mt-0.5">{item.tag}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#10181F]/70 border border-[#94AFB4]/15 flex items-start gap-3 text-xs text-[#94AFB4]">
                <ShieldCheck size={18} className="text-[#2EB2B6] shrink-0 mt-0.5" />
                <span>
                  {rc.principleText}
                </span>
              </div>
            </div>

            {/* Right Telemetry Output */}
            <div className="lg:col-span-6 rounded-3xl bg-[#10181F] border border-[#94AFB4]/15 p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-3.5 border-b border-[#94AFB4]/15">
                <div className="text-xs uppercase font-bold text-[#94AFB4] tracking-wider">
                  Risk Model Output
                </div>
                <div className="px-2.5 py-1 rounded-full bg-[#00A76F]/15 border border-[#00A76F]/30 text-[#00A76F] text-[10px] font-mono-num font-bold">
                  1:2.4 TARGET RATIO
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-[#FF5630]/10 border border-[#FF5630]/25">
                  <div className="text-[10px] font-bold text-[#FFAC82] uppercase tracking-wider mb-1">
                    Max Capital Risk
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-white">
                    ₹{maxRiskPerTrade.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-[#94AFB4] mt-1">Strict Stop-Loss Cap</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#00A76F]/10 border border-[#00A76F]/25">
                  <div className="text-[10px] font-bold text-[#77ED8B] uppercase tracking-wider mb-1">
                    Target Gain / Trade
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold font-mono-num text-[#77ED8B]">
                    +₹{targetProfit.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-[#94AFB4] mt-1">At 1:2.4 Confluence Level</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#182228] border border-[#94AFB4]/15 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-[#5EB8B6] uppercase tracking-wider">
                    Optimal Module Match
                  </span>
                  <span className="text-[10px] font-mono-num text-[#94AFB4]">
                    {recommendation.idealFor}
                  </span>
                </div>
                <h4 className="text-base font-extrabold font-barlow text-white">{recommendation.title}</h4>
                <p className="text-xs text-[#94AFB4] leading-relaxed">{recommendation.desc}</p>
                <div className="pt-1.5 flex flex-wrap items-center gap-3 text-[11px] font-mono-num text-[#CBD5E1]">
                  <span>{recommendation.frequency}</span>
                  <span className="opacity-40">•</span>
                  <span>{recommendation.holding}</span>
                </div>
              </div>

              <Link
                to="/services"
                className="w-full py-3.5 rounded-[14px] m-btn-teal text-xs sm:text-sm flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Activate {recommendation.title}</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default RiskCalculator;
