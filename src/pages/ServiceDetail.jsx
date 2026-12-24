import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../Firebase';
import { CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';
import PageHero from '../Components/PageHero';
import { useSiteContent } from '../context/SiteContentContext';

const formatPrice = (val, fallback) => {
  if (!val) return fallback;
  const s = String(val).trim();
  return s.startsWith('₹') ? s : `₹${s}`;
};

const ServiceDetail = () => {
  const { content } = useSiteContent();
  const g = content.global;
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'services', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setService(docSnap.data());
        } else {
          setService({
            title: id.replace('-', ' ').toUpperCase(),
            shortDesc: "High conviction research with strict risk management parameters.",
            fullDesc: "This research service is designed to provide high-conviction market opportunities with clearly specified entry zones, stop losses, and multi-tier profit targets.\n\nOur analytical approach incorporates institutional volume profiles, order flow analysis, and momentum confirmation to deliver consistent risk-to-reward ratios.",
            features: [
              "Real-time SMS broadcast directly to your registered mobile number",
              "Defined entry price range with strict stop-loss",
              "Multi-target profit booking guidance (Target 1 & Target 2)",
              "Live market updates and exit notifications during active sessions",
              "Complete compliance with SEBI Research Analyst guidelines"
            ],
            pricing: [
              { plan: "Monthly Research", price: "₹9,999", duration: "30 Days", desc: "Best for active traders looking for monthly flexibility." },
              { plan: "Quarterly Alpha", price: "₹24,999", duration: "90 Days", desc: "Recommended for consistent capital compounding.", popular: true },
              { plan: "Annual Institutional", price: "₹74,999", duration: "365 Days", desc: "Maximum savings with priority senior analyst support." }
            ]
          });
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen m-section-default flex items-center justify-center text-[#0D9488] font-bold text-sm">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#2EB2B6] animate-ping" />
          <span>Syncing Research Dossier...</span>
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen m-section-default flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-2xl font-extrabold font-barlow mb-4" style={{ color: 'var(--text-primary)' }}>
          Research Desk Not Found
        </h2>
        <Link to="/services" className="px-6 py-3 rounded-[14px] m-btn-teal text-xs">
          Return to Research Catalog
        </Link>
      </div>
    );
  }

  const pricingTiers = service.pricing || [
    { plan: "Monthly Access", price: formatPrice(service.monthlyPrice, "₹9,999"), duration: "30 Days", desc: "Ideal for testing strategy confluence and risk parameters." },
    { plan: "Quarterly Desk", price: formatPrice(service.quarterlyPrice, "₹24,999"), duration: "90 Days", desc: "Most popular choice for active swing and derivative traders.", popular: true },
    { plan: service.halfYearlyPrice ? "Half Yearly Desk" : "Annual Enterprise", price: formatPrice(service.halfYearlyPrice, "₹74,999"), duration: service.halfYearlyPrice ? "180 Days" : "365 Days", desc: "Extended research desk access with dedicated onboarding." }
  ];

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={service.title}
        subtitle={service.shortDesc}
        backgroundImage={service.imageUrl || "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop"}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">

        {/* Main Dossier Card */}
        <div className="rounded-[28px] m-card m-top-accent p-7 sm:p-11 space-y-10">

          {/* Header Stats */}
          <div
            className="flex flex-wrap items-center justify-between pb-6 border-b gap-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center gap-2 text-xs font-mono-num text-[#0D9488] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#2EB2B6]" />
              <span className="uppercase">SEBI RA Module: {g.sebiReg}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#00A76F]/10 border border-[#00A76F]/25 text-[#00A76F] text-xs font-bold">
                Target {service.rr || "R:R 1:2.4+"}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#0C68E9]/10 border border-[#0C68E9]/25 text-[#0C68E9] text-xs font-bold">
                Official SMS Dispatch
              </span>
            </div>
          </div>

          {/* Strategy Overview */}
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              Strategy Architecture
            </h2>
            <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line" style={{ color: 'var(--text-secondary)' }}>
              {service.fullDesc || service.shortDesc}
            </p>
          </div>

          {/* Key Risk & Execution Safeguards */}
          <div className="space-y-5 pt-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <h3 className="text-xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              Key Risk &amp; Execution Safeguards
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              {(service.features || [
                "Defined entry range with predetermined hard stop-loss",
                "Two-tier profit targets (T1 and T2) with partial booking guidance",
                "Strict adherence to 1-2% max risk per position",
                "Real-time SMS broadcast direct to registered mobile"
              ]).map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl m-card-ice flex items-start gap-3 text-sm"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <CheckCircle2 size={18} className="text-[#00A76F] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & Activation Plans */}
          <div className="space-y-6 pt-6 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  Research Subscriptions
                </h3>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Select your duration. Payments are 100% SEBI-compliant.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A76F]">
                <ShieldCheck size={15} />
                <span>Zero Hidden Fees</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {pricingTiers.map((tier, i) => (
                <div
                  key={i}
                  className={`relative rounded-[22px] p-6 flex flex-col justify-between transition-all duration-200 ${
                    tier.popular
                      ? 'm-card-ice border-2 border-[#2EB2B6] shadow-[0_12px_30px_rgba(46,178,182,0.16)]'
                      : 'm-card-soft'
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-[#2EB2B6] text-white text-[10px] font-bold uppercase tracking-widest shadow-sm">
                      Most Popular
                    </div>
                  )}

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-lg font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                        {tier.plan}
                      </h4>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                        {tier.desc}
                      </p>
                    </div>

                    <div className="pt-2">
                      <span className="text-3xl font-extrabold font-mono-num text-[#0D9488]">
                        {tier.price}
                      </span>
                      <span className="text-xs font-mono-num ml-1.5" style={{ color: 'var(--text-muted)' }}>
                        / {tier.duration}
                      </span>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    <Link
                      to="/payment"
                      className={`w-full py-3 rounded-[14px] text-xs flex items-center justify-center gap-2 cursor-pointer ${
                        tier.popular ? 'm-btn-teal' : 'm-btn-ink'
                      }`}
                    >
                      <CreditCard size={14} />
                      <span>Activate via UPI / NEFT</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default ServiceDetail;
