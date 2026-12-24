import React, { useState, useEffect } from "react";
import { collection, addDoc, serverTimestamp, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { db, auth } from "../Firebase";
import { signOut } from "firebase/auth";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus, X, Upload, CheckCircle2, Loader2, Trash2,
  ShieldAlert, ShieldCheck, Edit2, LayoutDashboard, Mail, User,
  Phone, MessageSquare, Clock, LogOut, Sparkles,
  ExternalLink, Menu, Sun, Moon, Image as ImageIcon
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useSiteContent } from "../context/SiteContentContext";
import SiteContentEditor from "../Components/admin/SiteContentEditor";
import ImageUploadField from "../Components/admin/ImageUploadField";

const Admin = () => {
  const { isDark, toggleTheme } = useTheme();
  const { content, customSections } = useSiteContent();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [isFetchingContacts, setIsFetchingContacts] = useState(false);
  const [contacts, setContacts] = useState([]);
  const [currentTab, setCurrentTab] = useState("cms");
  const [kycSubmissions, setKycSubmissions] = useState([]);
  const [isFetchingKyc, setIsFetchingKyc] = useState(false);
  const [consultations, setConsultations] = useState([]);
  const [isFetchingConsultations, setIsFetchingConsultations] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Service Form State
  const [title, setTitle] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [features, setFeatures] = useState([""]);
  const [indexNumber, setIndexNumber] = useState("");
  const [risk, setRisk] = useState("");
  const [horizon, setHorizon] = useState("");
  const [rr, setRr] = useState("");
  const [category, setCategory] = useState("options");
  const [monthlyPrice, setMonthlyPrice] = useState("");
  const [quarterlyPrice, setQuarterlyPrice] = useState("");
  const [halfYearlyPrice, setHalfYearlyPrice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [serviceImageUrl, setServiceImageUrl] = useState("");

  useEffect(() => {
    setCurrentUser(auth.currentUser);
    fetchServices();
    fetchContacts();
    fetchKyc();
    fetchConsultations();
  }, []);

  const handleLogout = async () => {
    if (window.confirm("Are you sure you want to sign out?")) {
      try {
        await signOut(auth);
      } catch (error) {
        console.error("Logout error:", error);
      }
    }
  };

  const fetchKyc = async () => {
    setIsFetchingKyc(true);
    try {
      const querySnapshot = await getDocs(collection(db, "kyc"));
      const kycData = querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      kycData.sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
      setKycSubmissions(kycData);
    } catch (error) {
      console.error("Error fetching KYC:", error);
    } finally {
      setIsFetchingKyc(false);
    }
  };

  const fetchConsultations = async () => {
    setIsFetchingConsultations(true);
    try {
      const querySnapshot = await getDocs(collection(db, "consultations"));
      const consultationData = querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      consultationData.sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
      setConsultations(consultationData);
    } catch (error) {
      console.error("Error fetching consultations:", error);
    } finally {
      setIsFetchingConsultations(false);
    }
  };

  const deleteConsultation = async (id) => {
    if (window.confirm("Delete this consultation lead?")) {
      try {
        await deleteDoc(doc(db, "consultations", id));
        fetchConsultations();
      } catch (error) {
        console.error("Error deleting consultation:", error);
      }
    }
  };

  const deleteKyc = async (id) => {
    if (window.confirm("Delete this KYC record?")) {
      try {
        await deleteDoc(doc(db, "kyc", id));
        fetchKyc();
      } catch (error) {
        console.error("Error deleting KYC:", error);
      }
    }
  };

  const fetchServices = async () => {
    setIsFetching(true);
    try {
      const querySnapshot = await getDocs(collection(db, "services"));
      const servicesData = querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      servicesData.sort((a, b) => (Number(a.indexNumber) || 0) - (Number(b.indexNumber) || 0));
      setServices(servicesData);
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setIsFetching(false);
    }
  };

  const fetchContacts = async () => {
    setIsFetchingContacts(true);
    try {
      const querySnapshot = await getDocs(collection(db, "contacts"));
      const contactsData = querySnapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      contactsData.sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
      setContacts(contactsData);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    } finally {
      setIsFetchingContacts(false);
    }
  };

  const deleteContact = async (id) => {
    if (window.confirm("Delete this message?")) {
      try {
        await deleteDoc(doc(db, "contacts", id));
        fetchContacts();
      } catch (error) {
        console.error("Error deleting contact:", error);
      }
    }
  };

  const handleEdit = (service) => {
    setEditingId(service.id);
    setTitle(service.title || "");
    setShortDesc(service.shortDesc || "");
    setFullDesc(service.fullDesc || "");
    setFeatures(service.features && service.features.length > 0 ? service.features : [""]);
    setIndexNumber(service.indexNumber ?? "");
    setRisk(service.risk || "");
    setHorizon(service.horizon || "");
    setRr(service.rr || "");
    setCategory(service.category || "options");
    setMonthlyPrice(service.monthlyPrice || "");
    setQuarterlyPrice(service.quarterlyPrice || "");
    setHalfYearlyPrice(service.halfYearlyPrice || "");
    setServiceImageUrl(service.imageUrl || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setShortDesc("");
    setFullDesc("");
    setFeatures([""]);
    setIndexNumber("");
    setRisk("");
    setHorizon("");
    setRr("");
    setCategory("options");
    setMonthlyPrice("");
    setQuarterlyPrice("");
    setHalfYearlyPrice("");
    setServiceImageUrl("");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      try {
        await deleteDoc(doc(db, "services", id));
        fetchServices();
      } catch (error) {
        console.error("Error deleting service:", error);
      }
    }
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const addFeature = () => setFeatures([...features, ""]);

  const removeFeature = (index) => {
    if (features.length > 1) {
      setFeatures(features.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !shortDesc || !fullDesc) {
      alert("Please fill all required fields (Title, Short Description, Full Description).");
      return;
    }

    setLoading(true);
    try {
      const validFeatures = features.filter((f) => f.trim() !== "");

      const serviceData = {
        title,
        shortDesc,
        fullDesc,
        features: validFeatures,
        indexNumber: indexNumber ? Number(indexNumber) : 0,
        risk,
        horizon,
        rr,
        category,
        monthlyPrice,
        quarterlyPrice,
        halfYearlyPrice,
        imageUrl: serviceImageUrl,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, "services", editingId), serviceData);
      } else {
        await addDoc(collection(db, "services"), {
          ...serviceData,
          createdAt: serverTimestamp(),
        });
      }

      setSuccess(true);
      fetchServices();
      resetForm();
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error saving service: ", error);
      alert("Failed to save service. " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const navGroups = [
    {
      label: "Website CMS",
      items: [
        { id: "cms", label: "Pages & Content", icon: Sparkles, badge: customSections.length || null, badgeColor: "bg-[#2EB2B6]" },
        { id: "services", label: "Services Manager", icon: LayoutDashboard, badge: services.length || null, badgeColor: "bg-[#6E74E6]" },
      ],
    },
    {
      label: "Operations",
      items: [
        { id: "contacts", label: "Contact Requests", icon: Mail, badge: contacts.length || null, badgeColor: "bg-[#FF5630]" },
        { id: "kyc", label: "KYC Submissions", icon: ShieldCheck, badge: kycSubmissions.length || null, badgeColor: "bg-[#00A76F]" },
        { id: "consultations", label: "Consultation Leads", icon: MessageSquare, badge: consultations.length || null, badgeColor: "bg-[#F59E0B]" },
      ],
    },
  ];

  const selectTab = (id) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
  };

  const renderSidebarContent = () => (
    <>
      <div className="flex items-center justify-between gap-2 mb-8 px-1">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2EB2B6] to-[#6E74E6] p-[1.5px] shadow-sm">
            <div className="w-full h-full bg-[#090B2B] rounded-[10px] flex items-center justify-center">
              <div className="flex items-end gap-0.5 h-4">
                <span className="w-1 h-2.5 bg-[#2EB2B6] rounded-sm" />
                <span className="w-1 h-4 bg-[#00A76F] rounded-sm" />
                <span className="w-1 h-3 bg-[#6E74E6] rounded-sm" />
              </div>
            </div>
          </div>
          <div>
            <div className="font-barlow font-extrabold text-sm tracking-tight text-white">
              {content.global.brandPart1} <span className="text-[#2EB2B6]">{content.global.brandPart2}</span>
            </div>
            <p className="text-[9.5px] uppercase tracking-widest text-[#94AFB4] font-semibold">
              Admin CMS Studio
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#94AFB4] hover:text-white cursor-pointer"
          aria-label="Close sidebar"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-6">
        {navGroups.map((group) => (
          <div key={group.label} className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#62748E] px-3">
              {group.label}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#2EB2B6] text-white shadow-[0_6px_16px_rgba(46,178,182,0.35)]"
                      : "text-[#94AFB4] hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span
                      className={`ml-auto min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold text-white flex items-center justify-center ${
                        isActive ? "bg-white/25" : item.badgeColor
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="mt-auto pt-5 border-t border-white/[0.08] space-y-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-xs font-bold text-[#CAD5E2] flex items-center justify-center gap-2 transition-colors"
        >
          <ExternalLink size={14} className="text-[#2EB2B6]" />
          <span>View Live Website</span>
        </a>

        <div className="flex items-center justify-between px-1.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-white/[0.08] flex items-center justify-center text-[#2EB2B6] shrink-0">
              <User size={15} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {currentUser?.displayName || "Admin User"}
              </p>
              <p className="text-[10px] text-[#94AFB4] truncate">{currentUser?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2 text-[#94AFB4] hover:text-[#FF5630] hover:bg-white/[0.06] rounded-lg transition-all cursor-pointer shrink-0"
            title="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <main className="m-section-default min-h-screen flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-[264px] bg-[#090B2B] h-screen sticky top-0 flex-col p-5 text-white shrink-0 border-r border-white/[0.06]">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-[200] flex"
          >
            <div
              className="fixed inset-0 bg-[#0F172B]/70 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 w-[272px] max-w-[85vw] bg-[#090B2B] h-full flex flex-col p-5 text-white shadow-2xl"
            >
              {renderSidebarContent()}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header
          className="sticky top-0 z-30 h-16 px-4 sm:px-8 border-b backdrop-blur-md flex items-center justify-between gap-4"
          style={{
            backgroundColor: "var(--bg-header)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl border cursor-pointer"
              style={{
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <p className="text-xs font-extrabold font-barlow truncate" style={{ color: "var(--text-primary)" }}>
                {currentTab === "cms"
                  ? "Website Content & Image CMS"
                  : currentTab === "services"
                  ? "Research Services Manager"
                  : currentTab === "contacts"
                  ? "Contact Inquiries"
                  : currentTab === "kyc"
                  ? "KYC Document Vault"
                  : "Consultation Leads"}
              </p>
              <p className="text-[10px] font-mono-num text-[#0D9488] truncate">
                SEBI RA: {content.global.sebiReg}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border transition-colors hover:border-[#2EB2B6] cursor-pointer"
              style={{
                backgroundColor: "var(--bg-paper)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={15} className="text-[#FFB900]" /> : <Moon size={15} />}
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold hover:border-[#2EB2B6] hover:text-[#0D9488] transition-colors"
              style={{
                backgroundColor: "var(--bg-paper)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-secondary)",
              }}
            >
              <ExternalLink size={13} />
              <span>Live Site</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <div className="flex-1 p-4 sm:p-7 lg:p-9 max-w-[1400px] w-full mx-auto space-y-7">
          {/* Quick KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: "CMS Sections Customized", value: `${customSections.length} / 22`, accent: "text-[#0D9488]", icon: Sparkles, tab: "cms" },
              { label: "Active Services", value: services.length, accent: "text-[#6E74E6]", icon: LayoutDashboard, tab: "services" },
              { label: "Contact Inquiries", value: contacts.length, accent: "text-[#FF5630]", icon: Mail, tab: "contacts" },
              { label: "KYC & Leads", value: kycSubmissions.length + consultations.length, accent: "text-[#00A76F]", icon: ShieldCheck, tab: "kyc" },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => selectTab(kpi.tab)}
                  className="m-card-soft rounded-2xl p-4 text-left flex items-center gap-3.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2EB2B6]/10 border border-[#2EB2B6]/20 flex items-center justify-center shrink-0">
                    <Icon size={18} className={kpi.accent} />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xl font-extrabold font-barlow leading-tight ${kpi.accent}`}>
                      {kpi.value}
                    </p>
                    <p className="text-[11px] font-medium truncate" style={{ color: "var(--text-muted)" }}>
                      {kpi.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {currentTab === "cms" ? (
              <motion.div
                key="cms"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <SiteContentEditor />
              </motion.div>
            ) : currentTab === "services" ? (
              <motion.div
                key="services"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: "var(--text-primary)" }}>
                    Manage Research Services
                  </h1>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Add, edit, reorder, upload hero images, and set risk/pricing details for every research desk.
                  </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 items-start">
                  {/* Form */}
                  <div className="lg:col-span-7 m-card m-top-accent rounded-[24px] p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                      <h2 className="text-lg font-extrabold font-barlow flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                        {editingId ? <Edit2 size={18} className="text-[#2EB2B6]" /> : <Plus size={18} className="text-[#2EB2B6]" />}
                        <span>{editingId ? "Edit Service" : "Add New Service"}</span>
                      </h2>
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetForm}
                          className="text-xs text-[#FF5630] font-bold flex items-center gap-1 cursor-pointer hover:underline"
                        >
                          <X size={14} /> Cancel Edit
                        </button>
                      )}
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Service Title *
                          </label>
                          <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="m-input px-3.5 py-2.5 text-sm font-medium"
                            placeholder="e.g. Index Options Precision"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Display Order
                          </label>
                          <input
                            type="number"
                            value={indexNumber}
                            onChange={(e) => setIndexNumber(e.target.value)}
                            className="m-input px-3.5 py-2.5 text-sm font-mono-num"
                            placeholder="1"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Category
                          </label>
                          <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="m-input px-3 py-2.5 text-sm font-medium"
                          >
                            <option value="options">Options</option>
                            <option value="cash">Equity Cash</option>
                            <option value="futures">Futures</option>
                          </select>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Risk Profile
                          </label>
                          <input
                            type="text"
                            value={risk}
                            onChange={(e) => setRisk(e.target.value)}
                            className="m-input px-3 py-2.5 text-sm"
                            placeholder="Defined Risk"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Horizon
                          </label>
                          <input
                            type="text"
                            value={horizon}
                            onChange={(e) => setHorizon(e.target.value)}
                            className="m-input px-3 py-2.5 text-sm"
                            placeholder="Intraday"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Target R:R
                          </label>
                          <input
                            type="text"
                            value={rr}
                            onChange={(e) => setRr(e.target.value)}
                            className="m-input px-3 py-2.5 text-sm font-mono-num"
                            placeholder="1:2.4 R:R"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Monthly Price (₹)
                          </label>
                          <input
                            type="text"
                            value={monthlyPrice}
                            onChange={(e) => setMonthlyPrice(e.target.value)}
                            className="m-input px-3.5 py-2.5 text-sm font-mono-num"
                            placeholder="9,999"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Quarterly Price (₹)
                          </label>
                          <input
                            type="text"
                            value={quarterlyPrice}
                            onChange={(e) => setQuarterlyPrice(e.target.value)}
                            className="m-input px-3.5 py-2.5 text-sm font-mono-num"
                            placeholder="24,999"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                            Half Yearly / Annual (₹)
                          </label>
                          <input
                            type="text"
                            value={halfYearlyPrice}
                            onChange={(e) => setHalfYearlyPrice(e.target.value)}
                            className="m-input px-3.5 py-2.5 text-sm font-mono-num"
                            placeholder="74,999"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                          Short Description *
                        </label>
                        <input
                          type="text"
                          value={shortDesc}
                          onChange={(e) => setShortDesc(e.target.value)}
                          className="m-input px-3.5 py-2.5 text-sm"
                          placeholder="Brief summary shown on cards..."
                        />
                      </div>

                      <ImageUploadField
                        label="Service Hero & Card Image"
                        value={serviceImageUrl}
                        defaultValue=""
                        onChange={setServiceImageUrl}
                        hint="Recommended 1920x1080px"
                      />

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold block" style={{ color: "var(--text-secondary)" }}>
                          Full Description *
                        </label>
                        <textarea
                          value={fullDesc}
                          onChange={(e) => setFullDesc(e.target.value)}
                          rows={4}
                          className="m-input px-3.5 py-2.5 text-sm resize-y"
                          placeholder="Detailed research architecture & methodology..."
                        />
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold" style={{ color: "var(--text-secondary)" }}>
                            Key Features
                          </label>
                          <button
                            type="button"
                            onClick={addFeature}
                            className="text-xs font-bold text-[#0D9488] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Plus size={13} /> Add Feature
                          </button>
                        </div>
                        <div className="space-y-2">
                          {features.map((feature, index) => (
                            <div key={index} className="flex gap-2">
                              <input
                                type="text"
                                value={feature}
                                onChange={(e) => handleFeatureChange(index, e.target.value)}
                                className="m-input flex-1 px-3.5 py-2 text-sm"
                                placeholder={`Feature ${index + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() => removeFeature(index)}
                                className="w-10 rounded-xl border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                              >
                                <X size={15} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-[14px] m-btn-teal text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                      >
                        {loading ? <Loader2 size={16} className="animate-spin" /> : editingId ? "Update Service" : "Publish Service"}
                      </button>

                      {success && (
                        <div className="p-3.5 rounded-xl bg-[#00A76F]/10 border border-[#00A76F]/30 text-[#00A76F] text-xs font-bold flex items-center justify-center gap-2">
                          <CheckCircle2 size={16} /> Service saved successfully!
                        </div>
                      )}
                    </form>
                  </div>

                  {/* Existing Services List */}
                  <div className="lg:col-span-5 space-y-3">
                    <h3 className="text-base font-extrabold font-barlow px-1" style={{ color: "var(--text-primary)" }}>
                      Published Services ({services.length})
                    </h3>

                    {isFetching ? (
                      <div className="flex justify-center p-10">
                        <Loader2 className="animate-spin text-[#2EB2B6]" size={28} />
                      </div>
                    ) : services.length === 0 ? (
                      <div className="m-card-soft rounded-2xl p-8 text-center text-xs" style={{ color: "var(--text-muted)" }}>
                        No custom services uploaded yet. Default services from the CMS are currently displayed.
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[820px] overflow-y-auto pr-1">
                        {services.map((service) => (
                          <div
                            key={service.id}
                            className="m-card-soft rounded-2xl p-4 flex gap-3.5 items-center"
                          >
                            <div
                              className="w-16 h-16 rounded-xl overflow-hidden border flex items-center justify-center shrink-0"
                              style={{ backgroundColor: "var(--bg-subtle)", borderColor: "var(--border-subtle)" }}
                            >
                              {service.imageUrl ? (
                                <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover" />
                              ) : (
                                <ImageIcon size={18} style={{ color: "var(--text-muted)", opacity: 0.45 }} />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono-num font-bold text-[#0D9488]">
                                  #{service.indexNumber || 0}
                                </span>
                                <h4 className="font-bold text-sm truncate" style={{ color: "var(--text-primary)" }}>
                                  {service.title}
                                </h4>
                              </div>
                              <p className="text-xs line-clamp-1 mt-0.5" style={{ color: "var(--text-muted)" }}>
                                {service.shortDesc}
                              </p>
                              <div className="flex flex-wrap gap-2 mt-1.5 text-[10px] font-mono-num" style={{ color: "var(--text-secondary)" }}>
                                {service.rr && <span className="text-[#0D9488] font-bold">{service.rr}</span>}
                                {service.monthlyPrice && <span>₹{service.monthlyPrice}/mo</span>}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleEdit(service)}
                                className="w-8 h-8 rounded-lg border flex items-center justify-center hover:border-[#2EB2B6] hover:text-[#0D9488] cursor-pointer transition-colors"
                                style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                                title="Edit Service"
                              >
                                <Edit2 size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(service.id)}
                                className="w-8 h-8 rounded-lg border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                                title="Delete Service"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ) : currentTab === "contacts" ? (
              <motion.div
                key="contacts"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: "var(--text-primary)" }}>
                    Contact Requests
                  </h1>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Inquiries submitted via the homepage and contact page.
                  </p>
                </div>

                {isFetchingContacts ? (
                  <div className="flex justify-center p-16">
                    <Loader2 className="animate-spin text-[#2EB2B6]" size={36} />
                  </div>
                ) : contacts.length === 0 ? (
                  <div className="m-card rounded-[24px] p-16 text-center">
                    <Mail size={40} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-bold" style={{ color: "var(--text-muted)" }}>
                      No contact requests yet.
                    </p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {contacts.map((contact) => (
                      <div key={contact.id} className="m-card-soft m-top-accent rounded-[22px] p-6 flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 bg-[#2EB2B6]/12 text-[#0D9488] rounded-xl flex items-center justify-center shrink-0">
                              <User size={19} />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-base font-extrabold font-barlow truncate" style={{ color: "var(--text-primary)" }}>
                                {contact.fullName}
                              </h4>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-[#0D9488]">New Inquiry</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteContact(contact.id)}
                            className="p-2 rounded-lg border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white cursor-pointer transition-colors"
                            title="Delete Inquiry"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="space-y-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                          <div className="flex items-center gap-2">
                            <Phone size={13} className="text-[#2EB2B6] shrink-0" />
                            <span className="font-mono-num font-bold">{contact.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail size={13} className="text-[#2EB2B6] shrink-0" />
                            <span className="truncate font-medium">{contact.email}</span>
                          </div>
                          <div className="flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                            <Clock size={13} className="shrink-0" />
                            <span className="text-[10px] font-bold uppercase">
                              {contact.timestamp ? new Date(contact.timestamp.seconds * 1000).toLocaleString() : "Recently"}
                            </span>
                          </div>
                        </div>

                        <div
                          className="mt-auto p-3.5 rounded-xl border text-xs leading-relaxed italic"
                          style={{ backgroundColor: "var(--bg-subtle)", borderColor: "var(--border-subtle)", color: "var(--text-secondary)" }}
                        >
                          &ldquo;{contact.message}&rdquo;
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : currentTab === "consultations" ? (
              <motion.div
                key="consultations"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: "var(--text-primary)" }}>
                    Consultation Leads
                  </h1>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Leads captured from the popup modal and consultation triggers.
                  </p>
                </div>

                {isFetchingConsultations ? (
                  <div className="flex justify-center p-16">
                    <Loader2 className="animate-spin text-[#2EB2B6]" size={36} />
                  </div>
                ) : consultations.length === 0 ? (
                  <div className="m-card rounded-[24px] p-16 text-center">
                    <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-bold" style={{ color: "var(--text-muted)" }}>
                      No consultation leads yet.
                    </p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {consultations.map((lead) => (
                      <div key={lead.id} className="m-card-soft m-top-accent rounded-[22px] p-6 flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 bg-[#F59E0B]/15 text-[#B76E00] rounded-xl flex items-center justify-center shrink-0">
                              <MessageSquare size={19} />
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-base font-extrabold font-barlow truncate" style={{ color: "var(--text-primary)" }}>
                                {lead.name}
                              </h4>
                              <span className="text-[10px] font-bold uppercase text-[#0D9488]">
                                Source: {lead.source === "/" ? "Homepage" : lead.source || "Site"}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => deleteConsultation(lead.id)}
                            className="p-2 rounded-lg border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white cursor-pointer transition-colors"
                            title="Delete Lead"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="space-y-1.5 text-xs" style={{ color: "var(--text-secondary)" }}>
                          <div className="flex items-center gap-2">
                            <Phone size={13} className="text-[#2EB2B6] shrink-0" />
                            <span className="font-mono-num font-bold">{lead.mobile}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail size={13} className="text-[#2EB2B6] shrink-0" />
                            <span className="truncate font-medium">{lead.email}</span>
                          </div>
                          <div className="flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                            <Clock size={13} className="shrink-0" />
                            <span className="text-[10px] font-bold uppercase">
                              {lead.timestamp ? new Date(lead.timestamp.seconds * 1000).toLocaleString() : "Recently"}
                            </span>
                          </div>
                        </div>

                        <a
                          href={`https://wa.me/91${lead.mobile?.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-auto w-full py-2.5 bg-[#00A76F] hover:bg-[#0D9488] text-white rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                        >
                          Reply on WhatsApp
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="kyc"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: "var(--text-primary)" }}>
                    KYC Submissions
                  </h1>
                  <p className="text-xs sm:text-sm mt-1" style={{ color: "var(--text-muted)" }}>
                    Identity verification records and uploaded client documents.
                  </p>
                </div>

                {isFetchingKyc ? (
                  <div className="flex justify-center p-16">
                    <Loader2 className="animate-spin text-[#2EB2B6]" size={36} />
                  </div>
                ) : kycSubmissions.length === 0 ? (
                  <div className="m-card rounded-[24px] p-16 text-center">
                    <ShieldAlert size={40} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-bold" style={{ color: "var(--text-muted)" }}>
                      No KYC submissions found.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {kycSubmissions.map((kyc) => (
                      <div key={kyc.id} className="m-card m-top-accent rounded-[24px] p-6 sm:p-8 flex flex-col lg:flex-row gap-6">
                        <div className="flex-1 space-y-5">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                              <div className="w-11 h-11 bg-[#2EB2B6]/12 text-[#0D9488] rounded-xl flex items-center justify-center shrink-0">
                                <User size={22} />
                              </div>
                              <div>
                                <h3 className="text-xl font-extrabold font-barlow" style={{ color: "var(--text-primary)" }}>
                                  {kyc.fullName}
                                </h3>
                                <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                                  Submitted on {kyc.timestamp ? new Date(kyc.timestamp.seconds * 1000).toLocaleDateString() : "Recently"}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => deleteKyc(kyc.id)}
                              className="p-2 rounded-lg border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white cursor-pointer transition-colors"
                              title="Delete KYC Record"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <div
                            className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl border"
                            style={{ backgroundColor: "var(--bg-subtle)", borderColor: "var(--border-subtle)" }}
                          >
                            {[
                              { label: "Father's Name", value: kyc.fatherName },
                              { label: "Mobile", value: kyc.mobile, mono: true },
                              { label: "Email", value: kyc.email },
                              { label: "DOB", value: kyc.dob, mono: true },
                              { label: "PAN Number", value: kyc.panNumber, accent: true },
                              { label: "Address", value: kyc.address, full: true },
                            ].map((row) => (
                              <div key={row.label} className={row.full ? "sm:col-span-2" : ""}>
                                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                                  {row.label}
                                </p>
                                <p
                                  className={`text-sm font-bold mt-0.5 ${
                                    row.accent ? "text-[#0D9488] font-mono-num uppercase" : row.mono ? "font-mono-num" : ""
                                  }`}
                                  style={!row.accent ? { color: "var(--text-primary)" } : undefined}
                                >
                                  {row.value || "—"}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="lg:w-72 space-y-3">
                          <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>
                            Document Vault
                          </p>
                          <div className="grid grid-cols-3 lg:grid-cols-1 gap-3">
                            {[
                              { url: kyc.panUrl, name: "PAN Card" },
                              { url: kyc.aadharFrontUrl, name: "Aadhaar Front" },
                              { url: kyc.aadharBackUrl, name: "Aadhaar Back" },
                            ].map((d, i) => (
                              <a
                                key={i}
                                href={d.url || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group/doc relative aspect-video rounded-xl overflow-hidden border flex items-center justify-center"
                                style={{ backgroundColor: "var(--bg-subtle)", borderColor: "var(--border-subtle)" }}
                              >
                                {d.url ? (
                                  <>
                                    <img src={d.url} alt={d.name} className="w-full h-full object-cover transition-transform duration-300 group-hover/doc:scale-105" />
                                    <div className="absolute inset-0 bg-[#0F172B]/65 opacity-0 group-hover/doc:opacity-100 transition-opacity flex flex-col items-center justify-center gap-0.5">
                                      <span className="text-[10px] text-white font-bold uppercase tracking-wider">{d.name}</span>
                                      <span className="text-[9px] text-[#2EB2B6] font-semibold">Click to expand</span>
                                    </div>
                                  </>
                                ) : (
                                  <div className="flex flex-col items-center gap-1 opacity-40">
                                    <Upload size={16} />
                                    <span className="text-[9px] font-bold uppercase">Missing</span>
                                  </div>
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
};

export default Admin;
