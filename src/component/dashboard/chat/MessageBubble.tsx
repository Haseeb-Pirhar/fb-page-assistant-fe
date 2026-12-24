import type { ChatMessage } from "@/types";

export const MessageBubble = ({ message }: { message: ChatMessage }) => (
  <div className={`whitespace-pre-wrap rounded-lg p-3 ${message.role === "user" ? "ml-10 bg-pink-600 text-white" : "mr-10 border"}`}>
    {message.content}
  </div>
);
