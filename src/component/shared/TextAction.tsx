"use client";
import { useState } from "react";
import { Button } from ".";

export function TextAction({ placeholder, label, onSubmit, type = "text" }: {
  placeholder: string; label: string; type?: string; onSubmit: (v: string) => Promise<void>;
}) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  async function run() {
    if (!value.trim() || busy) return;
    setBusy(true);
    try { await onSubmit(value.trim()); setValue(""); } finally { setBusy(false); }
  }
  return (
    <div className="flex gap-2">
      <input type={type} value={value} placeholder={placeholder} className="flex-1 rounded-lg border bg-transparent p-2"
        onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} />
      <Button onClick={run} disabled={busy}>{busy ? "..." : label}</Button>
    </div>
  );
}
