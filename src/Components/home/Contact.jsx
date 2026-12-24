import React, { useState } from 'react';
import {
  Mail, Phone, MapPin, Send, ShieldCheck,
  Loader2, CheckCircle2, AlertCircle, Headphones
} from 'lucide-react';
import { db } from '../../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useSiteContent } from '../../context/SiteContentContext';

const Contact = () => {
  const { content } = useSiteContent();
  const c = content.contactHome;
  const g = content.global;
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!formData.fullName || !formData.email || !formData.phone || !formData.message) {
      setErrorMessage("Please complete all required fields before submitting.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        timestamp: serverTimestamp(),
      });

      const whatsappMessage = `Hello ${g.brandPart1} ${g.brandPart2} Desk, I have an inquiry:\n\n*Name:* ${formData.fullName}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Inquiry:* ${formData.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/${g.whatsappNumber}?text=${encodedMessage}`;

      setSuccess(true);
      setFormData({ fullName: '', email: '', phone: '', message: '' });

      setTimeout(() => {
        window.location.href = whatsappUrl;
        setSuccess(false);
      }, 1000);
    } catch (error) {
      console.error("Error submitting contact form: ", error);
      setErrorMessage("Something went wrong while connecting. Please contact our support team directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-20 m-section-subtle relative overflow-hidden border-t"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
                <Headphones size={14} />
                <span>{c.eyebrow}</span>
              </div>

              <h2
                className="text-2xl sm:text-3xl md:text-[40px] font-extrabold font-barlow tracking-[-0.02em] leading-[1.2]"
                style={{ color: 'var(--text-primary)' }}
              >
                {c.headingStart}{' '}
                <span className="text-[#2EB2B6]">{c.headingHighlight}</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {c.subtitle}
              </p>
            </div>

            {/* Live Status Pill */}
            <div className="p-4 rounded-2xl m-card-soft flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A76F] opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00A76F]" />
                </span>
                <div>
                  <div className="text-xs font-bold uppercase" style={{ color: 'var(--text-primary)' }}>
                    {c.statusTitle}
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {g.deskHours}
                  </div>
                </div>
              </div>
              <span className="text-[11px] font-bold text-[#0D9488] bg-[#2EB2B6]/10 px-2.5 py-1 rounded-lg border border-[#2EB2B6]/25">
                {g.responseTime}
              </span>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <a
                href={`tel:${(g.phonePrimary || '').replace(/\s+/g, '')}`}
                className="p-4 rounded-2xl m-card-soft flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 flex items-center justify-center text-[#0D9488] shrink-0">
                  <Phone size={19} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Direct Hotline
                  </div>
                  <div className="text-base font-bold font-mono-num group-hover:text-[#0D9488] transition-colors" style={{ color: 'var(--text-primary)' }}>
                    {g.phonePrimary}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${g.email}`}
                className="p-4 rounded-2xl m-card-soft flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#0C68E9]/10 border border-[#0C68E9]/25 flex items-center justify-center text-[#0C68E9] shrink-0">
                  <Mail size={19} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Official Email
                  </div>
                  <div className="text-sm sm:text-base font-bold group-hover:text-[#0D9488] transition-colors" style={{ color: 'var(--text-primary)' }}>
                    {g.email}
                  </div>
                </div>
              </a>

              <div className="p-4 rounded-2xl m-card-soft flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#6E74E6]/10 border border-[#6E74E6]/25 flex items-center justify-center text-[#6E74E6] shrink-0">
                  <MapPin size={19} />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Principal Office
                  </div>
                  <div className="text-xs leading-relaxed font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {g.address}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated Form Card */}
          <div className="lg:col-span-7 rounded-[28px] m-card m-top-accent p-7 sm:p-9">
            <div className="mb-6 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <h3 className="text-xl font-extrabold font-barlow mb-1" style={{ color: 'var(--text-primary)' }}>
                {c.formTitle}
              </h3>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                {c.formSubtitle}
              </p>
            </div>

            {errorMessage && (
              <div className="mb-5 p-4 rounded-xl bg-[#FF5630]/10 border border-[#FF5630]/25 text-xs text-[#FF5630] font-semibold flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {success && (
              <div className="mb-5 p-4 rounded-xl bg-[#00A76F]/10 border border-[#00A76F]/25 text-xs text-[#00A76F] font-semibold flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Inquiry saved! Redirecting to WhatsApp desk...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Vikram Sharma"
                    className="m-input px-4 py-3 text-sm font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="m-input px-4 py-3 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@domain.com"
                  className="m-input px-4 py-3 text-sm font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Message / Trading Requirements *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Specify your capital size, trading instruments (Options / Cash / Futures), and goals..."
                  className="m-input px-4 py-3 text-sm font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-[14px] m-btn-teal text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Transmitting Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>{c.submitBtnText}</span>
                  </>
                )}
              </button>
            </form>

            <div
              className="mt-5 pt-4 border-t flex items-center justify-between text-xs font-medium"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#00A76F]" /> 256-Bit Encrypted
              </span>
              <span>Zero Spam Guarantee</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
