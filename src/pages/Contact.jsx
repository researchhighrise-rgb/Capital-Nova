import React, { useState } from 'react';
import PageHero from '../Components/PageHero';
import {
  Phone, MapPin, Mail, Clock,
  Loader2, CheckCircle2, AlertCircle, Send, Headphones
} from 'lucide-react';
import { db } from '../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useSiteContent } from '../context/SiteContentContext';

const Contact = () => {
  const { content } = useSiteContent();
  const cp = content.contactPage;
  const g = content.global;
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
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
    if (!formData.fullName || !formData.phone || !formData.email || !formData.message) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        ...formData,
        timestamp: serverTimestamp(),
      });

      const whatsappMessage = `Hello, I have an inquiry for ${g.brandPart1} ${g.brandPart2}:\n\n*Name:* ${formData.fullName}\n*Phone:* ${formData.phone}\n*Email:* ${formData.email}\n*Inquiry:* ${formData.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/${g.whatsappNumber}?text=${encodedMessage}`;

      setSuccess(true);
      setFormData({ fullName: '', phone: '', email: '', message: '' });

      setTimeout(() => {
        window.location.href = whatsappUrl;
        setSuccess(false);
      }, 1000);
    } catch (error) {
      console.error("Error submitting contact form: ", error);
      setErrorMessage("Something went wrong while submitting. Please contact us directly via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={cp.heroTitle}
        subtitle={cp.heroSubtitle}
        backgroundImage={cp.heroImage}
      />

      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10">

          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0D9488]">
                <Headphones size={14} />
                <span>{cp.eyebrow}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold font-barlow tracking-tight leading-tight" style={{ color: 'var(--text-primary)' }}>
                {cp.headingStart}{' '}
                <span className="text-[#2EB2B6]">{cp.headingHighlight}</span>
              </h2>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {cp.subtitle}
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="p-5 m-card-soft rounded-2xl flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 flex items-center justify-center text-[#0D9488] shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-muted)' }}>Direct Lines</h4>
                  <p className="font-mono-num font-bold text-base" style={{ color: 'var(--text-primary)' }}>{g.phonePrimary}{g.phoneSecondary ? ` / ${g.phoneSecondary}` : ''}</p>
                </div>
              </div>

              <div className="p-5 m-card-soft rounded-2xl flex items-center gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0C68E9]/10 border border-[#0C68E9]/25 flex items-center justify-center text-[#0C68E9] shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-muted)' }}>Official Email</h4>
                  <p className="font-bold text-sm sm:text-base" style={{ color: 'var(--text-primary)' }}>{g.email}</p>
                </div>
              </div>

              <div className="p-5 m-card-soft rounded-2xl flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#6E74E6]/10 border border-[#6E74E6]/25 flex items-center justify-center text-[#6E74E6] shrink-0 mt-0.5">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-muted)' }}>Registered Address</h4>
                  <p className="font-medium text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {g.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl m-card-ice flex items-center gap-3 text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
              <Clock size={16} className="text-[#0D9488] shrink-0" />
              <span>Desk Hours: {g.deskHours}</span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-[28px] m-card m-top-accent p-7 sm:p-10">
            <h3 className="text-2xl font-extrabold font-barlow mb-1.5" style={{ color: 'var(--text-primary)' }}>
              {cp.formTitle}
            </h3>
            <p className="text-xs mb-7" style={{ color: 'var(--text-muted)' }}>
              {cp.formSubtitle}
            </p>

            {errorMessage && (
              <div className="mb-5 p-4 rounded-xl bg-[#FF5630]/10 border border-[#FF5630]/25 text-xs text-[#FF5630] font-semibold flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {success && (
              <div className="mb-5 p-4 rounded-xl bg-[#00A76F]/10 border border-[#00A76F]/25 text-xs text-[#00A76F] font-semibold flex items-center gap-2">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Inquiry saved! Opening WhatsApp chat...</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>Your Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="m-input px-4 py-3 text-sm font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>Mobile Phone *</label>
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
                <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>Email Address *</label>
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
                <label className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>Your Requirement / Query *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Share details on your capital allocation and preferred segment..."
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
                    <span>Connecting...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>{cp.submitBtnText}</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
};

export default Contact;
