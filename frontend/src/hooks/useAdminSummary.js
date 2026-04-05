import { useEffect, useState } from "react";

import adminService from "../services/adminService";

export function useAdminSummary({ enabled }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(Boolean(enabled));

  useEffect(() => {
    if (!enabled) {
      setSummary(null);
      setLoading(false);
      return;
    }

    let mounted = true;

    async function loadSummary() {
      setLoading(true);
      try {
        const data = await adminService.getOverview();
        if (mounted) {
          setSummary(data);
        }
      } catch (_error) {
        if (mounted) {
          setSummary(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadSummary();
    return () => {
      mounted = false;
    };
  }, [enabled]);

  return { summary, loading, setSummary };
}

export default useAdminSummary;
