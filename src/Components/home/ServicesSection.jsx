import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../../Firebase';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Zap, BarChart3,
  Coins, Layers, ChevronRight, Sparkles, TrendingUp
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

const getBadgeTheme = (title = '', idx = 0) => {
  const t = title.toLowerCase();
  if (t.includes('option')) {
    return {
      icon: <Zap size={22} className="text-white" />,
      gradient: "from-[#4338CA] to-[#0F766E]"
    };
  }
  if (t.includes('cash') || t.includes('equity')) {
    return {
      icon: <Coins size={22} className="text-white" />,
      gradient: "from-[#0B7285] to-[#14B8A6]"
    };
  }
  if (t.includes('future')) {
    return {
      icon: <TrendingUp size={22} className="text-white" />,
      gradient: "from-[#6D28D9] to-[#7C3AED]"
    };
  }
  const fallbacks = [
    "from-[#4338CA] to-[#0F766E]",
    "from-[#0B7285] to-[#14B8A6]",
    "from-[#6D28D9] to-[#7C3AED]",
    "from-[#C2410C] to-[#EA580C]"
  ];
  return {
    icon: <BarChart3 size={22} className="text-white" />,
    gradient: fallbacks[idx % fallbacks.length]
  };
};

const ServicesSection = () => {
  const { content } = useSiteContent();
  const s = content.servicesSection;
  const fallbackServices = Array.isArray(s.defaultServices) ? s.defaultServices : [];
  const [services, setServices] = useState([]);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const q = query(collection(db, "services"), orderBy("indexNumber", "asc"));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        if (data.length > 0) {
          setServices(data);
        } else {
          setServices([]);
        }
      } catch (err) {
        console.error("Error loading services", err);
        setServices([]);
      }
    };
    fetchServices();
  }, []);

  const displayedServices = services.length > 0 ? services : fallbackServices;

  const filteredServices = displayedServices.filter(item => {
    if (filter === 'all') return true;
    const t = ((item.title || '') + ' ' + (item.category || '')).toLowerCase();
    if (filter === 'options') return t.includes('option');
    if (filter === 'cash') return t.includes('cash') || t.includes('equity');
    if (filter === 'futures') return t.includes('future');
    return true;
  });

  return (
    <section id="services" className="py-16 md:py-20 m-section-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Multyfi-Style Section Header + Category Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
              <Layers size={14} />
              <span>{s.eyebrow}</span>
            </div>

            <h2
              className="text-2xl sm:text-3xl md:text-[40px] font-extrabold font-barlow tracking-[-0.02em] leading-[1.2]"
              style={{ color: 'var(--text-primary)' }}
            >
              {s.headingStart}{' '}
              <span className="text-[#2EB2B6]">{s.headingHighlight}</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {s.subtitle}
            </p>
          </div>

          {/* Clean Segmented Filter Pills */}
          <div
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl border self-start md:self-auto"
            style={{
              backgroundColor: 'var(--bg-paper)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {[
              { id: 'all', label: 'All Desks' },
              { id: 'options', label: 'Derivatives & Options' },
              { id: 'cash', label: 'Equity Cash & Swing' },
            ].map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#2EB2B6] text-white shadow-sm'
                    : 'hover:text-[#0D9488]'
                }`}
                style={filter !== tab.id ? { color: 'var(--text-secondary)' } : undefined}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredServices.map((service, idx) => {
            const badge = getBadgeTheme(service.title, idx);
            return (
              <motion.div
                key={service.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                viewport={{ once: true }}
                onClick={() => navigate(`/services/${service.id}`)}
                className="group m-card-soft rounded-[20px] p-6 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${badge.gradient} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}>
                      {badge.icon}
                    </div>
                    <div
                      className="p-2 rounded-full border group-hover:border-[#2EB2B6] group-hover:text-[#0D9488] transition-colors"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                    >
                      <ArrowUpRight size={16} />
                    </div>
                  </div>

                  <h3
                    className="text-lg font-extrabold font-barlow group-hover:text-[#0D9488] transition-colors mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] leading-relaxed mb-5 line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                    {service.shortDesc || "Disciplined research setups with predefined entry, stop-loss, and multi-target guidance."}
                  </p>

                  <div
                    className="space-y-2 py-3.5 border-t border-b text-xs"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex justify-between items-center">
                      <span style={{ color: 'var(--text-muted)' }}>Risk Profile</span>
                      <span className="text-[#00A76F] font-bold">{service.risk || "Calculated"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span style={{ color: 'var(--text-muted)' }}>Horizon</span>
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{service.horizon || "Intraday"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span style={{ color: 'var(--text-muted)' }}>Target Metric</span>
                      <span className="text-[#0D9488] font-mono-num font-bold">{service.rr || "1:2.4 R:R"}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs font-bold text-[#0D9488]">
                  <span>View Strategy Specs</span>
                  <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Multyfi-Style Centered Action + Custom Consultation Banner */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-5 p-6 sm:p-7 rounded-[20px] m-card-ice">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] text-white hidden sm:flex items-center justify-center shrink-0">
              <Sparkles size={20} />
            </div>
            <div>
              <h4 className="text-base font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                {s.ctaBannerTitle}
              </h4>
              <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {s.ctaBannerDesc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={s.primaryBtnLink || "/services"}
              className="px-5 py-3 rounded-full m-btn-teal text-xs sm:text-sm inline-flex items-center gap-1.5"
            >
              <span>{s.primaryBtnText}</span>
              <ChevronRight size={15} />
            </Link>
            <Link
              to={s.secondaryBtnLink || "/contact"}
              className="px-5 py-3 rounded-full border text-xs sm:text-sm font-bold hover:border-[#2EB2B6] hover:text-[#0D9488] transition-colors"
              style={{
                backgroundColor: 'var(--bg-paper)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {s.secondaryBtnText}
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
