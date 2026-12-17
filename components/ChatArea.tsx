import { RefObject } from "react";

import ChatMessage from "./ChatMessage";
import LoadingMessage from "./LoadingMessage";

type Message = {
  role: "user" | "assistant";
  content: string;
  type?: "chat" | "analysis";
};

type Props = {
  messages: Message[];
  loading: boolean;
  bottomRef: RefObject<HTMLDivElement | null>;
};

export default function ChatArea({
  messages,
  loading,
  bottomRef,
}: Props) {
 return (
  <div className="w-full">
    <div className="w-full max-w-5xl mx-auto space-y-6">
      {messages.map((message, index) => (
        <ChatMessage
          key={index}
          role={message.role}
          message={message.content}
          type={message.type}
        />
      ))}

      {loading && <LoadingMessage />}

      <div ref={bottomRef} />
    </div>
  </div>
);
}