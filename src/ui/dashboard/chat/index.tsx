"use client";
import { api } from "@/api/api-call";
import { Page } from "@/component/shared";
import { TextAction } from "@/component/shared/TextAction";
import { MessageBubble } from "@/component/dashboard/chat/MessageBubble";
import { useLoad } from "@/lib/useLoad";

export default function ChatScreen() {
  const { data, setData, error, setError } = useLoad(api.chatHistory);
  async function send(message: string) {
    setError("");
    setData((m) => [...(m ?? []), { role: "user", content: message }]);
    try {
      const { reply } = await api.sendChat(message);
      setData((m) => [...(m ?? []), { role: "assistant", content: reply }]);
    } catch (e) {
      setData((m) => (m ?? []).slice(0, -1));
      setError((e as Error).message);
      return false;
    }
  }
  return (
    <Page title="AI Chat" error={error}>
      <div className="space-y-3">{data?.map((m, i) => <MessageBubble key={i} message={m} />)}</div>
      <TextAction placeholder="Type your message..." label="Send" onSubmit={send} />
    </Page>
  );
}