import React, { useRef, useState } from 'react';
import { Upload, Link2, RotateCcw, Trash2, Loader2, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { uploadImageToCloudinary } from '../../config/cloudinary';

const ImageUploadField = ({
  label,
  value = '',
  defaultValue = '',
  onChange,
  hint,
  compact = false,
}) => {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [uploadErr, setUploadErr] = useState('');
  const [uploadOk, setUploadOk] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadErr('');
    setUploadOk(false);

    try {
      const secureUrl = await uploadImageToCloudinary(file);
      onChange(secureUrl);
      setUploadOk(true);
      setTimeout(() => setUploadOk(false), 2500);
    } catch (err) {
      setUploadErr(err?.message || 'Upload failed.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div
      className={`rounded-2xl border p-3.5 space-y-2.5 ${compact ? 'p-3' : 'p-4'}`}
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          {defaultValue !== undefined && value !== defaultValue && (
            <button
              type="button"
              onClick={() => onChange(defaultValue)}
              className="text-[10px] font-bold px-2 py-1 rounded-lg border inline-flex items-center gap-1 hover:border-[#2EB2B6] hover:text-[#0D9488] transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-paper)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
              title="Restore default image"
            >
              <RotateCcw size={10} />
              Default
            </button>
          )}
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="text-[10px] font-bold px-2 py-1 rounded-lg border inline-flex items-center gap-1 text-[#FF5630] border-[#FF5630]/30 bg-[#FF5630]/10 hover:bg-[#FF5630] hover:text-white transition-colors cursor-pointer"
              title="Clear image"
            >
              <Trash2 size={10} />
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        {/* Live Preview */}
        <div
          className={`${compact ? 'w-16 h-16' : 'w-full sm:w-28 h-20'} rounded-xl overflow-hidden border flex items-center justify-center shrink-0 relative`}
          style={{
            backgroundColor: 'var(--bg-paper)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {value ? (
            <img
              src={value}
              alt={label}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.opacity = '0.2';
              }}
            />
          ) : (
            <ImageIcon size={20} style={{ color: 'var(--text-muted)', opacity: 0.5 }} />
          )}
          {uploading && (
            <div className="absolute inset-0 bg-[#0F172B]/65 flex items-center justify-center">
              <Loader2 size={18} className="text-[#2EB2B6] animate-spin" />
            </div>
          )}
        </div>

        {/* Upload Button + Direct URL Input */}
        <div className="flex-1 space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="px-3 py-1.5 rounded-xl bg-[#2EB2B6] hover:bg-[#279A9D] text-white text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {uploading ? <Loader2 size={12} className="animate-spin" /> : <Upload size={12} />}
              <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            </button>

            {uploadOk && (
              <span className="text-[11px] font-bold text-[#00A76F] inline-flex items-center gap-1">
                <CheckCircle2 size={12} /> Uploaded
              </span>
            )}
            {hint && (
              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                {hint}
              </span>
            )}
          </div>

          <div className="relative">
            <Link2 size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Or paste image URL (https://... or /img/...)"
              className="m-input pl-8 pr-3 py-2 text-xs font-medium"
            />
          </div>

          {uploadErr && (
            <p className="text-[11px] font-semibold text-[#FF5630]">{uploadErr}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageUploadField;
