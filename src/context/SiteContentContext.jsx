import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { collection, doc, onSnapshot, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../Firebase';
import { DEFAULT_SITE_CONTENT, SITE_CONTENT_KEYS } from '../data/defaultSiteContent';

const SiteContentContext = createContext({
  content: DEFAULT_SITE_CONTENT,
  loading: false,
  syncError: null,
  customSections: [],
  updateSection: async () => {},
  resetSection: async () => {},
  resetAll: async () => {},
});

const isPlainObject = (val) => val !== null && typeof val === 'object' && !Array.isArray(val);

const deepMerge = (base, override) => {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return Array.isArray(override) ? override : base;
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const result = { ...base };
    Object.keys(override).forEach((key) => {
      if (key === '_updatedAt' || key === '_sectionKey') return;
      result[key] = key in base ? deepMerge(base[key], override[key]) : override[key];
    });
    return result;
  }
  return override;
};

export const SiteContentProvider = ({ children }) => {
  const [overrides, setOverrides] = useState({});
  const [loading, setLoading] = useState(true);
  const [syncError, setSyncError] = useState(null);

  useEffect(() => {
    const colRef = collection(db, 'site_content');
    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        const nextOverrides = {};
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (data && typeof data === 'object') {
            nextOverrides[docSnap.id] = data;
          }
        });
        setOverrides(nextOverrides);
        setSyncError(null);
        setLoading(false);
      },
      (err) => {
        console.warn('Site content live sync fallback to defaults:', err?.message || err);
        setSyncError(err?.message || 'Unable to sync live site content');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const content = React.useMemo(() => {
    const merged = {};
    SITE_CONTENT_KEYS.forEach((key) => {
      merged[key] = deepMerge(DEFAULT_SITE_CONTENT[key], overrides[key]);
    });
    return merged;
  }, [overrides]);

  useEffect(() => {
    if (content?.global?.siteTitle) {
      document.title = content.global.siteTitle;
    }
  }, [content?.global?.siteTitle]);

  const updateSection = useCallback(async (sectionKey, sectionData) => {
    if (!SITE_CONTENT_KEYS.includes(sectionKey)) {
      throw new Error(`Unknown CMS section: ${sectionKey}`);
    }
    const cleanPayload = JSON.parse(JSON.stringify(sectionData));
    await setDoc(doc(db, 'site_content', sectionKey), {
      ...cleanPayload,
      _sectionKey: sectionKey,
      _updatedAt: serverTimestamp(),
    });
  }, []);

  const resetSection = useCallback(async (sectionKey) => {
    await deleteDoc(doc(db, 'site_content', sectionKey));
  }, []);

  const resetAll = useCallback(async () => {
    await Promise.all(
      SITE_CONTENT_KEYS.map((key) => deleteDoc(doc(db, 'site_content', key)))
    );
  }, []);

  const customSections = React.useMemo(() => Object.keys(overrides), [overrides]);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        loading,
        syncError,
        customSections,
        updateSection,
        resetSection,
        resetAll,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSiteContent = () => useContext(SiteContentContext);
