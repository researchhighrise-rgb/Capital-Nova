import React, { useState, useEffect, useMemo } from 'react';
import {
  Save, RotateCcw, ExternalLink, Search, Plus, Trash2,
  ArrowUp, ArrowDown, CheckCircle2, AlertCircle, Loader2,
  Globe, Home, FileText, ShieldCheck, Layers, Sparkles
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { DEFAULT_SITE_CONTENT } from '../../data/defaultSiteContent';
import ImageUploadField from './ImageUploadField';

// Navigation metadata for all 22 customizable CMS sections
const CMS_SECTIONS = [
  // Global
  { key: 'global', group: 'Global & Brand', label: 'Brand, Header & Footer', desc: 'Logo, name, SEBI reg, ticker, contacts, socials, popup, footer.', route: '/', icon: Globe },
  // Homepage
  { key: 'hero', group: 'Homepage Sections', label: 'Hero & Signal Radar', desc: 'Headlines, CTAs, background image, and live radar strategies.', route: '/', icon: Sparkles },
  { key: 'stats', group: 'Homepage Sections', label: 'Stats Highlights', desc: 'Platform highlight metrics and labels.', route: '/', icon: Home },
  { key: 'servicesSection', group: 'Homepage Sections', label: 'Services Showcase', desc: 'Section headings, CTA banner, and default fallback services.', route: '/', icon: Layers },
  { key: 'riskCalculator', group: 'Homepage Sections', label: 'Risk Calculator', desc: 'Dark spotlight headings, range bounds, and principle note.', route: '/', icon: Home },
  { key: 'aboutHome', group: 'Homepage Sections', label: 'Methodology & Comparison', desc: 'Comparison table rows, analyst dossier, and core pillars.', route: '/', icon: Home },
  { key: 'trustSection', group: 'Homepage Sections', label: 'SEBI Trust Card', desc: 'Accreditation badge, pillars, and verify button link.', route: '/', icon: ShieldCheck },
  { key: 'testimonials', group: 'Homepage Sections', label: 'Client Testimonials', desc: 'Reviews, ratings, and client photos (uploadable).', route: '/', icon: Home },
  { key: 'payment', group: 'Homepage Sections', label: 'Payment & Bank Details', desc: 'UPI QR image, VPA, HDFC bank account, IFSC, payment page copy.', route: '/payment', icon: Home },
  { key: 'contactHome', group: 'Homepage Sections', label: 'Homepage Contact', desc: 'Headings, live desk status label, and form copy.', route: '/', icon: Home },
  // Inner Pages
  { key: 'aboutPage', group: 'Inner Pages', label: 'About Page', desc: 'Hero banner, analyst portrait, story, philosophy & 4-step process.', route: '/about', icon: FileText },
  { key: 'servicesPage', group: 'Inner Pages', label: 'Services Catalog Page', desc: 'Hero banner image and catalog intro banner copy.', route: '/services', icon: FileText },
  { key: 'contactPage', group: 'Inner Pages', label: 'Contact Page', desc: 'Hero banner image, headings, and inquiry form text.', route: '/contact', icon: FileText },
  { key: 'kyc', group: 'Inner Pages', label: 'KYC Portal Page', desc: 'Hero banner image, verification headings, and security note.', route: '/kyc', icon: FileText },
  // Compliance & Legal
  { key: 'investorCharter', group: 'Compliance & Legal', label: 'Investor Charter', desc: 'Vision, mission, obligations, grievance levels, rights, do/donts.', route: '/investor', icon: ShieldCheck },
  { key: 'complaints', group: 'Compliance & Legal', label: 'Complaints & Audit', desc: 'Summary, monthly, yearly tables, and annual audit PDF links.', route: '/complaints', icon: ShieldCheck },
  { key: 'alerts', group: 'Compliance & Legal', label: 'Fraud Alerts', desc: 'Notice banner, warning copy, steps, and reporting info.', route: '/alerts', icon: ShieldCheck },
  { key: 'disclaimer', group: 'Compliance & Legal', label: 'Legal Disclaimer', desc: 'SEBI disclosures, dissemination notes, and risk statements.', route: '/disclaimer', icon: ShieldCheck },
  { key: 'terms', group: 'Compliance & Legal', label: 'Terms & Conditions', desc: 'Disciplinary history, associates, disclosures & key terms.', route: '/terms', icon: ShieldCheck },
  { key: 'refund', group: 'Compliance & Legal', label: 'Refund Policy', desc: 'Refund rules, suspension protections, and pre-payment checklist.', route: '/refund', icon: ShieldCheck },
  { key: 'aml', group: 'Compliance & Legal', label: 'AML Policy', desc: 'PMLA compliance framework, CDD, monitoring, retention.', route: '/aml', icon: ShieldCheck },
  { key: 'privacy', group: 'Compliance & Legal', label: 'Privacy Policy', desc: 'Data privacy commitment and security card text.', route: '/privacy', icon: ShieldCheck },
];

const GROUP_ORDER = ['Global & Brand', 'Homepage Sections', 'Inner Pages', 'Compliance & Legal'];

const isImageFieldKey = (key) => {
  const k = key.toLowerCase();
  return (
    k === 'img' ||
    k === 'image' ||
    k.endsWith('image') ||
    k.endsWith('imageurl') ||
    k.endsWith('logourl') ||
    k.endsWith('qrimageurl') ||
    k.includes('avatar')
  );
};

const isLongTextFieldKey = (key, val) => {
  if (typeof val === 'string' && val.length > 90) return true;
  const k = key.toLowerCase();
  return (
    k.includes('desc') ||
    k.includes('subtitle') ||
    k.includes('narrative') ||
    k.includes('disclosure') ||
    k.includes('notice') ||
    k.includes('quote') ||
    k.includes('footnote') ||
    k.includes('text') ||
    k.includes('mission') ||
    k.includes('highlight') ||
    k.includes('warning') ||
    k.includes('principle') ||
    k.includes('message')
  );
};

const formatLabel = (key) => {
  const overrides = {
    sebiReg: 'SEBI Registration No.',
    baslNo: 'BASL Membership No.',
    bseEnlistment: 'BSE Enlistment No.',
    upiId: 'UPI ID / VPA',
    ifsc: 'IFSC Code',
    qrImageUrl: 'UPI QR Code Image',
    logoUrl: 'Custom Brand Logo (optional)',
    heroBgImage: 'Hero Background Image (optional)',
    heroImage: 'Page Hero Background Image',
    analystImage: 'Lead Analyst Portrait Image',
    pdfUrl: 'Audit Report PDF URL',
    rr: 'Target Risk-Reward',
    cf: 'Carried Forward',
    over3: 'Pending > 3 Months',
    avg: 'Avg Resolution Time',
    pct: 'Change %',
    up: 'Trending Up?',
    img: 'Avatar / Image',
    cddDesc: 'Client Identification Description',
    cddNote: 'Client Identification Note',
  };
  if (overrides[key]) return overrides[key];
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
};

const createEmptyItemLike = (sample) => {
  if (typeof sample === 'string') return '';
  if (typeof sample === 'number') return 0;
  if (typeof sample === 'boolean') return true;
  if (sample && typeof sample === 'object' && !Array.isArray(sample)) {
    const next = {};
    Object.keys(sample).forEach((k) => {
      const v = sample[k];
      if (Array.isArray(v)) next[k] = [];
      else if (typeof v === 'number') next[k] = 0;
      else if (typeof v === 'boolean') next[k] = true;
      else next[k] = '';
    });
    return next;
  }
  return '';
};

const cloneDeep = (val) => JSON.parse(JSON.stringify(val));

const FieldRenderer = ({
  fieldKey,
  value,
  defaultValue,
  onChange,
  searchTerm = '',
  nested = false,
}) => {
  const label = formatLabel(fieldKey);

  // Primitive Boolean
  if (typeof value === 'boolean') {
    return (
      <label
        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border cursor-pointer"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
      >
        <span className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
          {label}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={value}
          onClick={() => onChange(!value)}
          className={`w-11 h-6 rounded-full transition-colors relative p-0.5 cursor-pointer ${
            value ? 'bg-[#00A76F]' : 'bg-slate-400/50'
          }`}
        >
          <span
            className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
              value ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </label>
    );
  }

  // Primitive Number
  if (typeof value === 'number') {
    return (
      <div className="space-y-1.5">
        <label className="text-xs font-bold block" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </label>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
          className="m-input px-3.5 py-2.5 text-sm font-mono-num font-semibold"
        />
      </div>
    );
  }

  // Image URL Field
  if (typeof value === 'string' && isImageFieldKey(fieldKey)) {
    return (
      <ImageUploadField
        label={label}
        value={value}
        defaultValue={typeof defaultValue === 'string' ? defaultValue : ''}
        onChange={onChange}
        compact={nested}
        hint="Cloudinary upload or direct URL"
      />
    );
  }

  // String Field (Text or Textarea)
  if (typeof value === 'string') {
    const useTextarea = isLongTextFieldKey(fieldKey, value);
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>
            {label}
          </label>
          {defaultValue !== undefined && value !== defaultValue && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              className="text-[10px] font-semibold text-[#0D9488] hover:underline cursor-pointer"
            >
              Restore default
            </button>
          )}
        </div>
        {useTextarea ? (
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            rows={value.length > 220 ? 4 : 3}
            className="m-input px-3.5 py-2.5 text-sm leading-relaxed resize-y"
          />
        ) : (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="m-input px-3.5 py-2.5 text-sm font-medium"
          />
        )}
      </div>
    );
  }

  // Array Field (String List or Object List)
  if (Array.isArray(value)) {
    const sampleItem =
      (Array.isArray(defaultValue) && defaultValue[0] !== undefined)
        ? defaultValue[0]
        : value[0];

    const moveItem = (idx, dir) => {
      const target = idx + dir;
      if (target < 0 || target >= value.length) return;
      const next = [...value];
      [next[idx], next[target]] = [next[target], next[idx]];
      onChange(next);
    };

    const removeItem = (idx) => {
      onChange(value.filter((_, i) => i !== idx));
    };

    const addItem = () => {
      onChange([...value, createEmptyItemLike(sampleItem ?? '')]);
    };

    const updateItem = (idx, nextItemVal) => {
      const next = [...value];
      next[idx] = nextItemVal;
      onChange(next);
    };

    const isObjectArray = value.some((item) => item && typeof item === 'object') ||
      (sampleItem && typeof sampleItem === 'object');

    return (
      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488]">
              {label}
            </h4>
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {value.length} item{value.length === 1 ? '' : 's'}
            </p>
          </div>
          <button
            type="button"
            onClick={addItem}
            className="px-3 py-1.5 rounded-xl bg-[#2EB2B6] hover:bg-[#279A9D] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Plus size={12} />
            <span>Add Item</span>
          </button>
        </div>

        {value.length === 0 ? (
          <p className="text-xs text-center py-4" style={{ color: 'var(--text-muted)' }}>
            No items yet. Click &ldquo;Add Item&rdquo; to create one.
          </p>
        ) : (
          <div className="space-y-3">
            {value.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border p-3.5 space-y-3"
                style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0D9488]">
                    Item #{idx + 1}
                    {isObjectArray && (item?.title || item?.label || item?.name || item?.symbol || item?.month || item?.year || item?.from || item?.parameter)
                      ? ` — ${item.title || item.label || item.name || item.symbol || item.month || item.year || item.from || item.parameter}`
                      : ''}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg border disabled:opacity-30 hover:border-[#2EB2B6] cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                      title="Move up"
                    >
                      <ArrowUp size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === value.length - 1}
                      className="p-1.5 rounded-lg border disabled:opacity-30 hover:border-[#2EB2B6] cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                      title="Move down"
                    >
                      <ArrowDown size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      className="p-1.5 rounded-lg border border-[#FF5630]/30 bg-[#FF5630]/10 text-[#FF5630] hover:bg-[#FF5630] hover:text-white cursor-pointer transition-colors"
                      title="Remove item"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>

                {isObjectArray && item && typeof item === 'object' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.keys(item).map((subKey) => {
                      const subVal = item[subKey];
                      const fullSpan =
                        Array.isArray(subVal) ||
                        isImageFieldKey(subKey) ||
                        (typeof subVal === 'string' && isLongTextFieldKey(subKey, subVal));
                      return (
                        <div key={subKey} className={fullSpan ? 'md:col-span-2' : ''}>
                          <FieldRenderer
                            fieldKey={subKey}
                            value={subVal}
                            defaultValue={Array.isArray(defaultValue) ? defaultValue[idx]?.[subKey] : undefined}
                            onChange={(nextSub) => updateItem(idx, { ...item, [subKey]: nextSub })}
                            searchTerm={searchTerm}
                            nested
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    value={typeof item === 'string' ? item : String(item ?? '')}
                    onChange={(e) => updateItem(idx, e.target.value)}
                    rows={typeof item === 'string' && item.length > 90 ? 3 : 2}
                    className="m-input px-3 py-2 text-sm resize-y"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
};

const SiteContentEditor = () => {
  const { content, customSections, updateSection, resetSection } = useSiteContent();
  const [activeKey, setActiveKey] = useState('global');
  const [draft, setDraft] = useState(() => cloneDeep(content.global));
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', msg: string }
  const [searchTerm, setSearchTerm] = useState('');

  const activeMeta = useMemo(
    () => CMS_SECTIONS.find((s) => s.key === activeKey) || CMS_SECTIONS[0],
    [activeKey]
  );

  // Sync draft when switching section or when live content arrives and editor is clean
  useEffect(() => {
    if (!dirty) {
      setDraft(cloneDeep(content[activeKey] || DEFAULT_SITE_CONTENT[activeKey]));
    }
  }, [activeKey, content, dirty]);

  const handleSelectSection = (key) => {
    if (dirty && !window.confirm('You have unsaved changes in this section. Discard them?')) {
      return;
    }
    setActiveKey(key);
    setDraft(cloneDeep(content[key] || DEFAULT_SITE_CONTENT[key]));
    setDirty(false);
    setFeedback(null);
  };

  const handleFieldChange = (fieldKey, nextVal) => {
    setDraft((prev) => ({ ...prev, [fieldKey]: nextVal }));
    setDirty(true);
    if (feedback) setFeedback(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      await updateSection(activeKey, draft);
      setDirty(false);
      setFeedback({
        type: 'success',
        msg: `"${activeMeta.label}" saved and published live to your website.`,
      });
    } catch (err) {
      console.error('CMS Save failed:', err);
      const isPerm = String(err?.message || '').toLowerCase().includes('permission');
      setFeedback({
        type: 'error',
        msg: isPerm
          ? 'Firestore permission denied. In Firebase Console -> Firestore Rules, allow read for all and write for authenticated admins on the `site_content` collection.'
          : `Failed to save changes: ${err?.message || 'Unknown error'}`,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm(`Reset "${activeMeta.label}" back to its default content and images?`)) {
      return;
    }
    setResetting(true);
    setFeedback(null);
    try {
      await resetSection(activeKey);
      const defaults = cloneDeep(DEFAULT_SITE_CONTENT[activeKey]);
      setDraft(defaults);
      setDirty(false);
      setFeedback({
        type: 'success',
        msg: `"${activeMeta.label}" restored to default values.`,
      });
    } catch (err) {
      console.error('CMS Reset failed:', err);
      setFeedback({
        type: 'error',
        msg: `Failed to reset section: ${err?.message || 'Unknown error'}`,
      });
    } finally {
      setResetting(false);
    }
  };

  const filteredSections = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return CMS_SECTIONS;
    return CMS_SECTIONS.filter(
      (s) =>
        s.label.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const draftKeys = useMemo(() => {
    const keys = Object.keys(draft || {});
    const q = searchTerm.trim().toLowerCase();
    if (!q) return keys;
    const matched = keys.filter((k) => {
      const labelMatch = formatLabel(k).toLowerCase().includes(q) || k.toLowerCase().includes(q);
      const val = draft[k];
      const strMatch = typeof val === 'string' && val.toLowerCase().includes(q);
      return labelMatch || strMatch;
    });
    return matched.length > 0 ? matched : keys;
  }, [draft, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#0D9488] mb-1">
            <Sparkles size={13} />
            <span>Live Website CMS</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-barlow tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Customize Pages, Content &amp; Images
          </h1>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            Edit text, buttons, tables, bank details, and upload images for the homepage and every inner page. Changes publish in real time.
          </p>
        </div>

        <div className="relative w-full sm:w-72 shrink-0">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search pages or fields..."
            className="m-input pl-10 pr-4 py-2.5 text-xs font-medium"
          />
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

        {/* Section Picker */}
        <div className="xl:col-span-4 m-card rounded-[24px] p-4 space-y-4 max-h-[760px] overflow-y-auto">
          {GROUP_ORDER.map((group) => {
            const items = filteredSections.filter((s) => s.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group} className="space-y-1.5">
                <p
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 pt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {group}
                </p>
                {items.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeKey === sec.key;
                  const isCustomized = customSections.includes(sec.key);
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => handleSelectSection(sec.key)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-[#2EB2B6]/12 border-[#2EB2B6] shadow-sm'
                          : 'border-transparent hover:bg-[#2EB2B6]/[0.06]'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                          isActive
                            ? 'bg-[#2EB2B6] text-white'
                            : 'bg-[#2EB2B6]/10 text-[#0D9488]'
                        }`}
                      >
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-xs font-bold truncate ${
                              isActive ? 'text-[#0D9488]' : ''
                            }`}
                            style={!isActive ? { color: 'var(--text-primary)' } : undefined}
                          >
                            {sec.label}
                          </span>
                          {isCustomized && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#00A76F] shrink-0"
                              title="Customized in Firestore"
                            />
                          )}
                        </div>
                        <p className="text-[11px] line-clamp-1 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                          {sec.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Active Section Editor */}
        <div className="xl:col-span-8 m-card m-top-accent rounded-[24px] p-5 sm:p-7 space-y-6">
          {/* Sticky Action Bar */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-extrabold font-barlow" style={{ color: 'var(--text-primary)' }}>
                  {activeMeta.label}
                </h2>
                {dirty && (
                  <span className="px-2 py-0.5 rounded-full bg-[#FFAB00]/15 text-[#B76E00] text-[10px] font-bold uppercase tracking-wider">
                    Unsaved Changes
                  </span>
                )}
                {!dirty && customSections.includes(activeKey) && (
                  <span className="px-2 py-0.5 rounded-full bg-[#00A76F]/12 text-[#00A76F] text-[10px] font-bold uppercase tracking-wider">
                    Customized Live
                  </span>
                )}
              </div>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                {activeMeta.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={activeMeta.route}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#2EB2B6] hover:text-[#0D9488] transition-colors"
                style={{
                  backgroundColor: 'var(--bg-paper)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <ExternalLink size={13} />
                <span>Preview</span>
              </a>

              <button
                type="button"
                onClick={handleReset}
                disabled={resetting || saving}
                className="px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 hover:border-[#FF5630] hover:text-[#FF5630] transition-colors cursor-pointer disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--bg-paper)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {resetting ? <Loader2 size={13} className="animate-spin" /> : <RotateCcw size={13} />}
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving || resetting}
                className="px-4 py-2 rounded-xl m-btn-teal text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                {saving ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </div>

          {/* Feedback Alert */}
          {feedback && (
            <div
              className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-start gap-2.5 ${
                feedback.type === 'success'
                  ? 'bg-[#00A76F]/10 border-[#00A76F]/30 text-[#00A76F]'
                  : 'bg-[#FF5630]/10 border-[#FF5630]/30 text-[#FF5630]'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
              )}
              <span>{feedback.msg}</span>
            </div>
          )}

          {/* Fields Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {draftKeys.map((fieldKey) => {
              const val = draft[fieldKey];
              const fullSpan =
                Array.isArray(val) ||
                isImageFieldKey(fieldKey) ||
                (typeof val === 'string' && isLongTextFieldKey(fieldKey, val));
              return (
                <div key={fieldKey} className={fullSpan ? 'md:col-span-2' : ''}>
                  <FieldRenderer
                    fieldKey={fieldKey}
                    value={val}
                    defaultValue={DEFAULT_SITE_CONTENT[activeKey]?.[fieldKey]}
                    onChange={(nextVal) => handleFieldChange(fieldKey, nextVal)}
                    searchTerm={searchTerm}
                  />
                </div>
              );
            })}
          </div>

          {/* Bottom Save Bar */}
          <div
            className="pt-5 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Firestore path: <code className="font-mono-num text-[#0D9488]">site_content/{activeKey}</code>
            </p>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving || resetting}
              className="px-6 py-3 rounded-[14px] m-btn-teal text-xs inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span>{saving ? 'Publishing Changes...' : 'Save & Publish Live'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SiteContentEditor;
