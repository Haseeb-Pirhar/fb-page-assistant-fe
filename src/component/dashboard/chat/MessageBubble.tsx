"use client";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { ChatMessage } from "@/types";

export const MessageBubble = ({ message }: { message: ChatMessage }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.scrollIntoView({ block: "nearest" }); }, []);
  const mine = message.role === "user";
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: mine ? 24 : -24 }} animate={{ opacity: 1, x: 0 }}
      className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-3xl px-4 py-3 ${mine ? "ml-auto rounded-br-md bg-rose text-white" : "rounded-bl-md bg-white shadow-sm"}`}>
      {message.content}
    </motion.div>
  );
};