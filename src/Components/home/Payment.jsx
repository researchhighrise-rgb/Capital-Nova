import React, { useState } from "react";
import {
  Copy, CheckCircle2, Lock, ShieldCheck,
  Building2, Smartphone, ArrowRight,
  Check, AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";

const PaymentSection = () => {
  const { content } = useSiteContent();
  const p = content.payment;
  const g = content.global;
  const [copied, setCopied] = useState(null);

  const bankDetails = {
    accountName: p.accountName,
    accountNumber: p.accountNumber,
    ifsc: p.ifsc,
    bankName: p.bankName,
    upiId: p.upiId,
  };

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(field);
      setTimeout(() => setCopied(null), 2200);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <section id="payment" className="py-16 md:py-20 m-section-paper relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
            <Lock size={14} />
            <span>{p.eyebrow}</span>
          </div>

          <h2
            className="text-2xl sm:text-3xl md:text-[40px] font-extrabold font-barlow tracking-[-0.02em] leading-[1.2]"
            style={{ color: 'var(--text-primary)' }}
          >
            {p.headingStart}{' '}
            <span className="text-[#2EB2B6]">{p.headingHighlight}</span>
          </h2>

          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {p.subtitle}
          </p>
        </div>

        {/* Copy Notification Toast */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="fixed top-24 right-6 z-50 px-5 py-3 rounded-2xl bg-[#00A76F] text-white text-xs font-bold shadow-xl flex items-center gap-2"
            >
              <CheckCircle2 size={16} />
              <span>Copied {copied} to clipboard!</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">

          {/* Method 1: UPI QR Scanner */}
          <div className="lg:col-span-5 rounded-[28px] m-card m-top-accent p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-2xl bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 flex items-center justify-center text-[#0D9488]">
                  <Smartphone size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                    Instant UPI Scanner
                  </h3>
                  <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Zero Transaction Fee
                  </p>
                </div>
              </div>

              {/* QR Container */}
              <div
                className="relative mx-auto max-w-[260px] aspect-square rounded-3xl bg-white p-4 border shadow-md overflow-hidden mb-6"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-[#2EB2B6] via-[#6E74E6] to-[#2EB2B6] opacity-75 animate-laser pointer-events-none" />
                <img
                  src={p.qrImageUrl || "/img/upi-qr.png"}
                  alt="Official UPI QR Code"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#2EB2B6] pointer-events-none" />
                <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#2EB2B6] pointer-events-none" />
                <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#2EB2B6] pointer-events-none" />
                <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#2EB2B6] pointer-events-none" />
              </div>

              {/* UPI Copy Bar */}
              <div
                className="p-3.5 rounded-2xl border flex items-center justify-between gap-2"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="overflow-hidden">
                  <span className="text-[10px] font-bold uppercase block" style={{ color: 'var(--text-muted)' }}>
                    Verified Corporate VPA
                  </span>
                  <span className="text-xs font-mono-num font-bold text-[#0D9488] truncate block">
                    {bankDetails.upiId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(bankDetails.upiId, "UPI ID")}
                  className="p-2.5 rounded-xl bg-[#2EB2B6]/12 hover:bg-[#2EB2B6] hover:text-white border border-[#2EB2B6]/30 text-[#0D9488] transition-all shrink-0 cursor-pointer"
                  title="Copy UPI ID"
                >
                  <Copy size={15} />
                </button>
              </div>
            </div>

            <div
              className="mt-5 pt-4 border-t flex items-center justify-center gap-2 text-xs font-medium"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              <ShieldCheck size={14} className="text-[#00A76F]" />
              <span>{p.upiFooterText}</span>
            </div>
          </div>

          {/* Method 2: Corporate Bank Details */}
          <div className="lg:col-span-7 rounded-[28px] m-card m-top-accent p-7 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div
                className="flex items-center justify-between pb-5 border-b"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#0C68E9]/10 border border-[#0C68E9]/25 flex items-center justify-center text-[#0C68E9]">
                    <Building2 size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                      Direct NEFT / RTGS / IMPS
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      HDFC Corporate Banking
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#00A76F]/10 border border-[#00A76F]/25 text-[#00A76F] text-xs font-bold">
                  <Check size={14} />
                  <span>{p.bankBadge}</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Account Beneficiary Name", val: bankDetails.accountName, key: "Account Name" },
                  { label: "Account Number", val: bankDetails.accountNumber, key: "Account Number", mono: true },
                  { label: "IFSC Code", val: bankDetails.ifsc, key: "IFSC Code", mono: true },
                  { label: "Bank & Branch", val: bankDetails.bankName, key: "Bank Name" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl border flex items-center justify-between gap-4"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider block mb-0.5" style={{ color: 'var(--text-muted)' }}>
                        {item.label}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-bold ${item.mono ? 'font-mono-num text-[#0D9488]' : ''}`}
                        style={!item.mono ? { color: 'var(--text-primary)' } : undefined}
                      >
                        {item.val}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.val, item.key)}
                      className="p-2 rounded-xl border hover:bg-[#2EB2B6] hover:text-white hover:border-[#2EB2B6] transition-all shrink-0 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-paper)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                      title={`Copy ${item.key}`}
                    >
                      <Copy size={15} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-[#FFAB00]/10 border border-[#FFAB00]/30 text-xs leading-relaxed space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-[#B76E00] uppercase tracking-wider">
                  <AlertCircle size={14} />
                  <span>Mandatory Statutory Compliance:</span>
                </div>
                <p style={{ color: 'var(--text-secondary)' }}>
                  {p.complianceNotice}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={`https://wa.me/${g.whatsappNumber}?text=${encodeURIComponent(`Hi ${g.brandPart1} ${g.brandPart2}, I have completed the payment transfer.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-[14px] bg-[#00A76F] hover:bg-[#0D9488] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_8px_18px_rgba(0,167,111,0.28)]"
              >
                <span>Share Payment Proof on WhatsApp</span>
                <ArrowRight size={14} />
              </a>

              <span className="text-xs font-mono-num font-semibold" style={{ color: 'var(--text-muted)' }}>
                Support Helpline: {g.phonePrimary}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PaymentSection;
