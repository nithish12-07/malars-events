import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_SITE_INFO, fetchSiteInfo } from "../services/api";

const SiteInfoContext = createContext({
  siteInfo: DEFAULT_SITE_INFO,
  loading: true,
});

export function SiteInfoProvider({ children }) {
  const [siteInfo, setSiteInfo] = useState(DEFAULT_SITE_INFO);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchSiteInfo()
      .then((data) => {
        if (active && data) {
          setSiteInfo({ ...DEFAULT_SITE_INFO, ...data });
        }
      })
      .catch(() => {
        // Keep safe defaults if API is temporarily unavailable
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteInfoContext.Provider value={{ siteInfo, loading }}>
      {children}
    </SiteInfoContext.Provider>
  );
}

export function useSiteInfo() {
  return useContext(SiteInfoContext);
}
