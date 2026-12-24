import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Mail, Phone, MapPin, Calendar,
  CreditCard, FileText, Upload, CheckCircle2,
  Loader2, ArrowRight, ShieldCheck, Lock, AlertCircle
} from 'lucide-react';
import PageHero from '../Components/PageHero';
import { db } from '../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useSiteContent } from '../context/SiteContentContext';
import { uploadImageToCloudinary } from '../config/cloudinary';

const KYC = () => {
  const { content } = useSiteContent();
  const k = content.kyc;
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    mobile: '',
    email: '',
    address: '',
    dob: '',
    panNumber: '',
  });

  const [files, setFiles] = useState({
    panUpload: null,
    aadharFront: null,
    aadharBack: null,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const [panUrl, aadharFrontUrl, aadharBackUrl] = await Promise.all([
        uploadImageToCloudinary(files.panUpload),
        uploadImageToCloudinary(files.aadharFront),
        uploadImageToCloudinary(files.aadharBack)
      ]);

      await addDoc(collection(db, "kyc"), {
        ...formData,
        panUrl,
        aadharFrontUrl,
        aadharBackUrl,
        status: 'pending',
        timestamp: serverTimestamp()
      });

      setSuccess(true);
      setFormData({
        fullName: '',
        fatherName: '',
        mobile: '',
        email: '',
        address: '',
        dob: '',
        panNumber: '',
      });
      setFiles({
        panUpload: null,
        aadharFront: null,
        aadharBack: null,
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error("KYC submission error:", error);
      setErrorMessage("KYC Submission failed. Please check your internet connection or documents and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="m-section-default min-h-screen pb-20">
      <PageHero
        title={k.heroTitle}
        subtitle={k.heroSubtitle}
        backgroundImage={k.heroImage}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="m-card m-top-accent rounded-[28px] p-7 sm:p-11"
        >
          <div className="flex items-center gap-4 mb-8 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="w-12 h-12 bg-[#2EB2B6]/12 border border-[#2EB2B6]/25 rounded-2xl flex items-center justify-center text-[#0D9488]">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {k.formTitle}
              </h2>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488] mt-0.5">
                {k.formSubtitle}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-fullName" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Full Name (As Per PAN Card) *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    id="kyc-fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Vikram Sharma"
                    className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                  />
                </div>
              </div>

              {/* Father Name */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-fatherName" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Father&apos;s Name *
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    id="kyc-fatherName"
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g. Rajesh Sharma"
                    className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                  />
                </div>
              </div>

              {/* Mobile */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-mobile" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Mobile Number (For Research SMS) *
                </label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    id="kyc-mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required
                    placeholder="+91 98765 43210"
                    className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-email" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Email Address *
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    id="kyc-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="name@email.com"
                    className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                  />
                </div>
              </div>

              {/* DOB */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-dob" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  Date of Birth *
                </label>
                <div className="relative">
                  <Calendar size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    id="kyc-dob"
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleInputChange}
                    required
                    className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                  />
                </div>
              </div>

              {/* PAN Number */}
              <div className="space-y-1.5">
                <label htmlFor="kyc-panNumber" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                  PAN Card Number *
                </label>
                <div className="relative">
                  <CreditCard size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    id="kyc-panNumber"
                    type="text"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleInputChange}
                    required
                    placeholder="ABCDE1234F"
                    className="m-input pl-11 pr-4 py-3 text-sm font-mono-num uppercase font-bold"
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1.5">
              <label htmlFor="kyc-address" className="text-xs font-semibold block" style={{ color: 'var(--text-secondary)' }}>
                Residential Address (As Per Aadhaar) *
              </label>
              <div className="relative">
                <MapPin size={16} className="absolute left-4 top-3.5 opacity-50" />
                <textarea
                  id="kyc-address"
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your complete residential address with PIN code..."
                  className="m-input pl-11 pr-4 py-3 text-sm font-medium resize-none"
                />
              </div>
            </div>

            {/* Document Uploads */}
            <div className="pt-6 border-t space-y-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center gap-2.5">
                <Upload size={19} className="text-[#0D9488]" />
                <h3 className="text-lg font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  Document Verification Uploads
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'pan-upload', name: 'panUpload', label: 'PAN Card Image *', placeholder: 'Upload PAN', file: files.panUpload },
                  { id: 'aadhar-front', name: 'aadharFront', label: 'Aadhaar Front *', placeholder: 'Aadhaar Front', file: files.aadharFront },
                  { id: 'aadhar-back', name: 'aadharBack', label: 'Aadhaar Back *', placeholder: 'Aadhaar Back', file: files.aadharBack },
                ].map((docItem) => (
                  <div key={docItem.id} className="space-y-2">
                    <label htmlFor={docItem.id} className="text-xs font-bold block" style={{ color: 'var(--text-muted)' }}>
                      {docItem.label}
                    </label>
                    <label
                      htmlFor={docItem.id}
                      className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl cursor-pointer hover:border-[#2EB2B6] hover:bg-[#2EB2B6]/[0.04] transition-all"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <input
                        type="file"
                        name={docItem.name}
                        onChange={handleFileChange}
                        accept="image/*"
                        required
                        className="hidden"
                        id={docItem.id}
                      />
                      {docItem.file ? (
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          <CheckCircle2 size={24} className="text-[#00A76F]" />
                          <span className="text-[11px] font-mono-num truncate max-w-[140px]" style={{ color: 'var(--text-primary)' }}>
                            {docItem.file.name}
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 text-center">
                          <Upload size={22} className="opacity-50" />
                          <span className="text-[11px] font-bold uppercase" style={{ color: 'var(--text-muted)' }}>
                            {docItem.placeholder}
                          </span>
                        </div>
                      )}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              {errorMessage && (
                <div role="alert" className="mb-4 p-4 rounded-xl bg-[#FF5630]/10 border border-[#FF5630]/25 text-xs text-[#FF5630] font-semibold flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-[14px] m-btn-teal text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={16} />
                    <span>Uploading &amp; Generating Statutory Agreement...</span>
                  </>
                ) : (
                  <>
                    <FileText size={16} />
                    <span>Submit KYC &amp; Generate Agreement</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 p-4 bg-[#00A76F]/10 border border-[#00A76F]/25 text-[#00A76F] text-xs font-bold rounded-xl flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    <span>KYC documents submitted successfully! Your research desk activation is underway.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>

          <p className="text-center mt-7 text-[11px] font-semibold uppercase tracking-wider flex items-center justify-center gap-2" style={{ color: 'var(--text-muted)' }}>
            <Lock size={12} className="text-[#00A76F]" />
            <span>{k.securityNote}</span>
          </p>
        </motion.div>
      </div>
    </main>
  );
};

export default KYC;
