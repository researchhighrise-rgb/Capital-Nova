import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSiteContent } from '../../context/SiteContentContext';

const Testimonials = () => {
  const { content } = useSiteContent();
  const t = content.testimonials;
  const reviews = Array.isArray(t.items) ? t.items : [];

  return (
    <section className="py-16 md:py-20 m-section-subtle relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Multyfi Header Style */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0D9488] block">
              {t.eyebrow}
            </span>
            <h2
              className="text-2xl sm:text-3xl md:text-[40px] font-extrabold font-barlow tracking-[-0.02em] leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.headingStart} <span className="text-[#2EB2B6]">{t.headingHighlight}</span>
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border shadow-sm"
            style={{
              backgroundColor: 'var(--bg-paper)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-[#FFB900] text-[#FFB900]" />
              ))}
            </div>
            <span className="text-xs font-extrabold" style={{ color: 'var(--text-primary)' }}>
              {t.ratingLabel}
            </span>
          </div>
        </div>

        {/* 3-Column Multyfi Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((user, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              viewport={{ once: true }}
              className="p-7 rounded-[20px] m-card-soft flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1">
                    {[...Array(Math.max(1, Math.min(5, Number(user.rating) || 5)))].map((_, idx) => (
                      <Star key={idx} size={15} className="fill-[#FFB900] text-[#FFB900]" />
                    ))}
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2EB2B6]/10 text-[#0D9488] text-[10px] font-bold">
                    {user.badge}
                  </span>
                </div>

                <Quote size={26} className="text-[#2EB2B6]/35 mb-3" />

                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                  &ldquo;{user.text}&rdquo;
                </p>
              </div>

              <div
                className="flex items-center gap-3.5 border-t pt-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="w-11 h-11 rounded-full overflow-hidden border border-[#2EB2B6]/40 shrink-0">
                  <img
                    src={user.img}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{user.name}</h4>
                  <p className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>{user.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
