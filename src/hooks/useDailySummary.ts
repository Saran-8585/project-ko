import { useState, useEffect, useCallback } from 'react';
import { formatFullDate } from '../utils/formatDate';
import { getDailySummaryReport } from '../db/reports';

export function useDailySummary() {
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getDailySummaryReport(formatFullDate(new Date()));
      setSummary(data);
    } catch {}
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  return { summary, loading, refresh: fetch };
}
