import React from "react";
import { ShieldCheck, BarChart3, Zap, Target } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";

const STAT_VISUALS = [
  { icon: BarChart3, accent: "from-[#2EB2B6] to-[#06B6D4]" },
  { icon: ShieldCheck, accent: "from-[#0B7285] to-[#14B8A6]" },
  { icon: Target, accent: "from-[#4338CA] to-[#0F766E]" },
  { icon: Zap, accent: "from-[#6E74E6] to-[#1D8EF5]" },
];

const Stats = () => {
  const { content } = useSiteContent();
  const s = content.stats;
  const statsData = Array.isArray(s.items) ? s.items : [];

  return (
    <section className="py-12 md:py-16 m-section-paper relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            {s.eyebrow}
          </p>
          <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            {s.note}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsData.map((stat, index) => {
            const visual = STAT_VISUALS[index % STAT_VISUALS.length];
            const Icon = visual.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                viewport={{ once: true }}
                className="m-card-ice rounded-[16px] p-4 sm:p-5 flex items-center gap-3.5"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${visual.accent} text-white flex items-center justify-center shrink-0 shadow-sm`}>
                  <Icon size={22} />
                </div>

                <div className="min-w-0">
                  <div className="text-lg sm:text-xl font-extrabold font-barlow leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold truncate" style={{ color: 'var(--text-secondary)' }}>
                    {stat.label}
                  </div>
                  <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                    {stat.subtext}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
