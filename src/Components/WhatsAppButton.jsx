import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const WhatsAppButton = () => {
  const { content } = useSiteContent();
  const g = content.global;
  const whatsappNumber = g.whatsappNumber || "919098693674";
  const message = g.whatsappMessage || "Hello Capital Nova Desk! I want to inquire about research services.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-[9998] w-14 h-14 bg-[#00A76F] hover:bg-[#0D9488] text-white rounded-2xl flex items-center justify-center shadow-[0_10px_28px_rgba(0,167,111,0.38)] border border-white/25 group cursor-pointer transition-colors"
      title="Direct WhatsApp Desk"
      aria-label="Direct WhatsApp Desk"
    >
      <MessageCircle size={25} className="fill-current" />

      {/* Sleek Tooltip */}
      <div className="absolute right-full mr-3.5 px-3.5 py-2 rounded-xl m-card shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap text-xs font-bold hidden md:flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#00A76F] animate-pulse" />
        <span>{g.whatsappTooltip || "WhatsApp Research Desk"}</span>
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
