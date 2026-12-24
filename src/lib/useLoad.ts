"use client";
import { useCallback, useEffect, useState } from "react";

export function useLoad<T>(loader: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const reload = useCallback(() => {
    setError("");
    loader().then(setData).catch((e: Error) => setError(e.message));
  }, [loader]);
  useEffect(reload, [reload]);
  return { data, setData, error, setError, reload };
}
