"use client";
import { animate, motion } from "framer-motion";
import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

export const Button = (props: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button {...props} className="rounded-full bg-rose px-5 py-2.5 font-semibold text-white shadow-md shadow-rose/25 transition hover:bg-plum active:scale-95 focus-visible:ring-2 focus-visible:ring-plum disabled:opacity-50" />
);

export const Card = ({ children }: { children: ReactNode }) => (
  <motion.div layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
    className="rounded-3xl border border-plum/10 bg-white/80 p-5 backdrop-blur">{children}</motion.div>
);

export const Page = ({ title, error, children }: { title: string; error?: string; children: ReactNode }) => (
  <section className="space-y-5">
    <h1 className="text-4xl">{title}</h1>
    {error && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-red-700">{error}</p>}
    {children}
  </section>
);

export const Stat = ({ label, value }: { label: string; value?: number }) => {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (value === undefined) return;
    const a = animate(0, value, { duration: 0.9, onUpdate: (v) => setShown(Math.round(v)) });
    return () => a.stop();
  }, [value]);
  return (
    <Card>
      <p className="text-sm opacity-60">{label}</p>
      <p className="font-display text-4xl text-rose">{value === undefined ? "-" : shown.toLocaleString()}</p>
    </Card>
  );
};