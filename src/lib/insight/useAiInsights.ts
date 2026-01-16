import { useEffect, useMemo, useState } from "react";
import type { Evidence } from "./evidence";
import type { LlmInsights } from "./api-client";
import { fetchInsights } from "./api-client";

function stableHash(obj: any) {
  // hash เบา ๆ สำหรับ demo/caching (พอ)
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).slice(0, 64);
}

const memoryCache = new Map<string, LlmInsights>();

export function useAiInsights(evidence: Evidence | null) {
  const key = useMemo(() => (evidence ? stableHash(evidence) : null), [evidence]);

  const [data, setData] = useState<LlmInsights | null>(() => (key ? memoryCache.get(key) ?? null : null));
  const [loading, setLoading] = useState<boolean>(!!evidence && !data);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!evidence || !key) return;

    const cached = memoryCache.get(key);
    if (cached) {
      setData(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchInsights(evidence)
      .then((x) => {
        if (cancelled) return;
        memoryCache.set(key, x);
        setData(x);
        setLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        setError(e?.message ?? "error");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [evidence, key]);

  return { data, loading, error };
}
