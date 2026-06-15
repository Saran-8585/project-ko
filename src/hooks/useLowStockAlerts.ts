import { useState, useEffect, useCallback } from 'react';
import { getLowStockItems } from '../db/inventory';

export function useLowStockAlerts(location: 'shop' | 'storage' = 'shop') {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getLowStockItems(location);
      setItems(data);
    } catch {}
    setLoading(false);
  }, [location]);

  useEffect(() => { fetch(); }, [fetch]);

  return { items, loading, refresh: fetch };
}
