import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, User, Mail, Send, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import { db } from '../Firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useSiteContent } from '../context/SiteContentContext';

const PopupForm = () => {
    const { content } = useSiteContent();
    const g = content.global;
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            let hasSeenPopup = false;
            try {
                hasSeenPopup = Boolean(sessionStorage.getItem('hasSeenPopup'));
            } catch {
                hasSeenPopup = false;
            }
            const isHomePage = location.pathname === '/';
            if (!hasSeenPopup && isHomePage && g.popupEnabled !== false) {
                setIsOpen(true);
            }
        }, 3500);

        const handleManualOpen = () => setIsOpen(true);
        window.addEventListener('open-popup', handleManualOpen);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('open-popup', handleManualOpen);
        };
    }, [location.pathname, g.popupEnabled]);

    const closePopup = (e) => {
        if (e && typeof e.stopPropagation === 'function') {
            e.stopPropagation();
        }
        setIsOpen(false);
        try {
            sessionStorage.setItem('hasSeenPopup', 'true');
        } catch {
            // Ignore storage errors in restricted environments
        }
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                closePopup();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { name, mobile, email } = formData;

            await addDoc(collection(db, "consultations"), {
                ...formData,
                timestamp: serverTimestamp(),
                source: window.location.pathname
            });

            const message = `Hello ${g.brandPart1} ${g.brandPart2} Desk! I want to request a research analyst consultation.\n\n*Name:* ${name}\n*Mobile:* ${mobile}\n*Email:* ${email}`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${g.whatsappNumber}?text=${encodedMessage}`;

            try {
                sessionStorage.setItem('hasSeenPopup', 'true');
            } catch {
                // Ignore
            }

            setTimeout(() => {
                window.location.href = whatsappUrl;
                setIsOpen(false);
                setLoading(false);
            }, 800);
        } catch (err) {
            console.error("Error saving consultation: ", err);
            setError("Something went wrong while connecting. Please try again or message directly.");
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    key="popup-modal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                    role="region"
                    aria-label="Research Analyst Desk Modal"
                >
                    <div className="sr-only" role="status" aria-live="polite">
                        Research desk inquiry dialog opened. Press Escape to close.
                    </div>

                    {/* Soft Slate Backdrop */}
                    <div
                        onClick={closePopup}
                        className="absolute inset-0 bg-[#0F172B]/65 backdrop-blur-sm"
                        aria-hidden="true"
                    />

                    {/* Multyfi Elevated Card Modal with 4px Top Gradient Bar */}
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        initial={{ opacity: 0, scale: 0.95, y: 15 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 15 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative z-10 w-full max-w-md rounded-[28px] m-card m-top-accent"
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={closePopup}
                            aria-label="Close dialog"
                            className="absolute top-5 right-5 p-2 rounded-xl border transition-colors z-30 cursor-pointer hover:border-[#2EB2B6]"
                            style={{
                                backgroundColor: 'var(--bg-subtle)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            <X size={17} />
                        </button>

                        <div className="p-7 pt-9 relative z-10">
                            <div className="mb-6 text-center">
                                <div
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold mb-3"
                                    style={{
                                        backgroundColor: 'var(--bg-pill-lavender)',
                                        color: '#0D9488',
                                    }}
                                >
                                    <Sparkles size={12} className="text-[#2EB2B6]" />
                                    <span>{g.popupBadge}</span>
                                </div>
                                <h3 className="text-2xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
                                    {g.popupTitle}
                                </h3>
                                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                                    {g.popupSubtitle}
                                </p>
                            </div>

                            {error && (
                                <div role="alert" className="mb-4 p-3 rounded-xl bg-[#FF5630]/10 border border-[#FF5630]/30 text-[#FF5630] text-xs font-medium">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-1.5">
                                    <label htmlFor="popup-name" className="text-xs font-semibold block ml-0.5" style={{ color: 'var(--text-secondary)' }}>
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                                        <input
                                            id="popup-name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                                            placeholder="Your full name"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="popup-mobile" className="text-xs font-semibold block ml-0.5" style={{ color: 'var(--text-secondary)' }}>
                                        Mobile Number
                                    </label>
                                    <div className="relative">
                                        <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                                        <input
                                            id="popup-mobile"
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                            required
                                            className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                                            placeholder="10-digit mobile number"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="popup-email" className="text-xs font-semibold block ml-0.5" style={{ color: 'var(--text-secondary)' }}>
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                                        <input
                                            id="popup-email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="m-input pl-11 pr-4 py-3 text-sm font-medium"
                                            placeholder="name@email.com"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3.5 mt-2 rounded-[14px] m-btn-teal text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                                >
                                    {loading ? (
                                        <Loader2 className="animate-spin" size={17} />
                                    ) : (
                                        <>
                                            <Send size={15} />
                                            <span>{g.popupButtonText}</span>
                                        </>
                                    )}
                                </button>
                            </form>

                            <div
                                className="mt-5 pt-3.5 border-t flex items-center justify-center gap-1.5 text-[11px] font-medium"
                                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                            >
                                <ShieldCheck size={13} className="text-[#00A76F]" />
                                <span>{g.popupFooterNote}</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default PopupForm;
