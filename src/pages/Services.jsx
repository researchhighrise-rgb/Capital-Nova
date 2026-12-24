import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../Firebase';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowUpRight, Target, Sparkles } from 'lucide-react';
import PageHero from '../Components/PageHero';
import { useSiteContent } from '../context/SiteContentContext';

const Services = () => {
  const { content } = useSiteContent();
  const sp = content.servicesPage;
  const fallbackServices = Array.isArray(content.servicesSection.defaultServices)
    ? content.servicesSection.defaultServices
    : [];
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const q = query(collection(db, 'services'), orderBy('indexNumber', 'asc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setServices(data);
      } catch (error) {
        console.error("Error fetching services:", error);
        setServices([]);
      }
    };

    fetchServices();
  }, []);

  const displayedServices = services.length > 0 ? services : fallbackServices;

  return (
    <main id="main-content" className="m-section-default min-h-screen">
      <PageHero
        title={sp.heroTitle}
        subtitle={sp.heroSubtitle}
        backgroundImage={sp.heroImage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-18">

        {/* Intro Banner */}
        <div className="mb-12 p-6 sm:p-8 rounded-[24px] m-card-ice flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#0D9488] block mb-1">
              {sp.bannerEyebrow}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
              {sp.bannerTitle}
            </h2>
          </div>

          <Link
            to="/contact"
            className="px-5 py-3 rounded-[14px] m-btn-teal text-xs inline-flex items-center gap-2 shrink-0"
          >
            <Sparkles size={14} />
            <span>{sp.bannerCta}</span>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedServices.map((service, index) => (
            <motion.div
              key={service.id || index}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="rounded-[24px] m-card-soft m-top-accent p-7 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Target size={22} />
                  </div>
                  <div
                    className="p-2 rounded-full border group-hover:border-[#2EB2B6] group-hover:text-[#0D9488] transition-colors"
                    style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                  >
                    <ArrowUpRight size={17} />
                  </div>
                </div>

                <h3
                  className="text-xl font-extrabold font-barlow group-hover:text-[#0D9488] transition-colors mb-2.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed mb-5 line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                  {service.shortDesc}
                </p>

                <div
                  className="space-y-2 py-3.5 border-t border-b text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--text-muted)' }}>Target Risk-Reward:</span>
                    <span className="text-[#0D9488] font-mono-num font-bold">{service.rr || "1:2.4 R:R"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: 'var(--text-muted)' }}>Time Horizon:</span>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{service.horizon || "Intraday"}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to={`/services/${service.id}`}
                  className="w-full py-3 rounded-[14px] m-btn-ink hover:bg-[#2EB2B6] text-xs flex items-center justify-center gap-2 group/btn"
                >
                  <span>View Strategy &amp; Pricing</span>
                  <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </main>
  );
};

export default Services;
