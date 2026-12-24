"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/api/api-call";
import { setToken } from "@/lib/auth";
import { TextAction } from "@/component/shared/TextAction";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  return (
    <>
      <TextAction type="password" placeholder="Password" label="Login" onSubmit={async (p) => {
        try { setToken((await api.login(p)).token); router.push("/dashboard"); }
        catch (e) { setError((e as Error).message); }
      }} />
      {error && <p className="text-red-600">{error}</p>}
    </>
  );
}
