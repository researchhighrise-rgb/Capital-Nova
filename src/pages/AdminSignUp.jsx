import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../Firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Mail, Lock, User, ArrowRight, Loader2, ShieldCheck, Eye, EyeOff } from 'lucide-react';

const AdminSignUp = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      if (formData.fullName) {
        await updateProfile(userCredential.user, {
          displayName: formData.fullName
        });
      }
      navigate('/admin');
    } catch (err) {
      console.error("Sign up error:", err);
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen m-section-default flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 multyfi-hero-aura pointer-events-none" />
      <div className="absolute inset-0 multyfi-grid opacity-55 pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] rounded-2xl flex items-center justify-center text-white shadow-lg mx-auto mb-5">
            <UserPlus size={28} />
          </div>
          <h1 className="text-3xl font-extrabold font-barlow tracking-tight mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Admin <span className="text-[#2EB2B6]">Sign Up</span>
          </h1>
          <p className="text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
            Create a new administrative account
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="m-card m-top-accent p-8 sm:p-9 rounded-[28px]"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider block" style={{ color: 'var(--text-secondary)' }}>
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" size={17} />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Master Admin"
                  onChange={handleInputChange}
                  required
                  className="m-input py-3.5 pl-11 pr-4 text-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider block" style={{ color: 'var(--text-secondary)' }}>
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" size={17} />
                <input
                  type="email"
                  name="email"
                  placeholder="admin@capitalnova.com"
                  onChange={handleInputChange}
                  required
                  className="m-input py-3.5 pl-11 pr-4 text-sm font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider block" style={{ color: 'var(--text-secondary)' }}>
                Secure Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" size={17} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="••••••••"
                  onChange={handleInputChange}
                  required
                  className="m-input py-3.5 pl-11 pr-11 text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 hover:opacity-100 cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-xl bg-[#FF5630]/10 border border-[#FF5630]/25 text-[#FF5630] text-xs font-bold text-center"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 m-btn-teal rounded-[14px] text-sm uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 mt-2 group cursor-pointer"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  <span>Register System Admin</span>
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="text-center mt-7 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: 'var(--text-muted)' }}>
            Capital Nova Systems
          </p>
        </motion.div>

        <p className="mt-6 text-center text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
          Already have credentials? <Link to="/admin-login" className="text-[#0D9488] hover:underline">Sign In</Link>
        </p>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-3 flex items-center justify-center gap-2 w-full hover:text-[#0D9488] transition-colors text-xs font-bold uppercase tracking-widest cursor-pointer"
          style={{ color: 'var(--text-muted)' }}
        >
          <ShieldCheck size={14} /> Back to Gateway
        </button>
      </div>
    </main>
  );
};

export default AdminSignUp;
