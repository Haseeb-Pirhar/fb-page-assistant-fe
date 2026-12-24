"use client";
import { motion, MotionConfig } from "framer-motion";
import { Sparkles } from "lucide-react";
import { LoginForm } from "@/component/login/LoginForm";

export default function LoginScreen() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="petals grid min-h-screen place-items-center p-5">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-5 rounded-[2rem] bg-white/80 p-8 text-center shadow-xl shadow-plum/10 backdrop-blur">
          <motion.div animate={{ rotate: [0, 12, -12, 0] }} transition={{ duration: 1.4 }} className="mx-auto w-fit rounded-full bg-blush p-4 text-rose">
            <Sparkles />
          </motion.div>
          <h1 className="text-3xl">Beauty and Care Assistant</h1>
          <LoginForm />
        </motion.div>
      </main>
    </MotionConfig>
  );
}