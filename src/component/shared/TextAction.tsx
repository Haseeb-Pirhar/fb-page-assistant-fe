"use client";
import { useState } from "react";
import { Button } from ".";

export function TextAction({ placeholder, label, onSubmit, type = "text" }: {
  placeholder: string; label: string; type?: string; onSubmit: (v: string) => Promise<void | false>;
}) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  async function run() {
    if (!value.trim() || busy) return;
    setBusy(true);
    // onSubmit returns false on failure, so the typed text is kept
    try { if ((await onSubmit(value.trim())) !== false) setValue(""); } finally { setBusy(false); }
  }
  return (
    <div className="flex gap-2">
      <input type={type} value={value} placeholder={placeholder} className="flex-1 rounded-lg border bg-transparent p-2"
        onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && run()} />
      <Button onClick={run} disabled={busy}>{busy ? "..." : label}</Button>
    </div>
  );
}