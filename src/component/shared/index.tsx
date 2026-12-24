import type { ButtonHTMLAttributes, ReactNode } from "react";

export const Button = (props: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button {...props} className="rounded-lg bg-pink-600 px-4 py-2 text-white disabled:opacity-50" />
);

export const Card = ({ children }: { children: ReactNode }) => (
  <div className="rounded-xl border p-4">{children}</div>
);

export const Page = ({ title, error, children }: { title: string; error?: string; children: ReactNode }) => (
  <section className="space-y-4">
    <h1 className="text-2xl font-semibold">{title}</h1>
    {error && <p className="text-red-600">{error}</p>}
    {children}
  </section>
);

export const Stat = ({ label, value }: { label: string; value?: number }) => (
  <Card><p className="text-sm opacity-60">{label}</p><p className="text-2xl font-bold">{value ?? "-"}</p></Card>
);
