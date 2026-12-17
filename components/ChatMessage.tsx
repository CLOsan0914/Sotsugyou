type Props = {
  role: "user" | "assistant";
  message: string;
  type?: "chat" | "analysis";
};

export default function ChatMessage({
  role,
  message,
  type = "chat",
}: Props) {
  const isUser = role === "user";

  if (type === "analysis") {
    return (
      <div className="flex justify-center">
        <div
          className="
            w-full
            max-w-3xl
            bg-green-50
            border
            border-green-300
            rounded-2xl
            p-5
            shadow-sm
          "
        >
          <div className="font-bold text-green-700 mb-3">
            ✅ 分析結果
          </div>

          <div className="whitespace-pre-wrap break-words text-slate-900">
            {message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div
          className="
            w-10
            h-10
            rounded-full
            bg-indigo-600
            text-white
            flex
            items-center
            justify-center
            shrink-0
          "
        >
          🤖
        </div>
      )}

      <div
        className={`
          max-w-[75%]
          px-5
          py-4
          rounded-2xl
          whitespace-pre-wrap
          break-words
          shadow-sm
          ${
            isUser
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-900"
          }
        `}
      >
        {message}
      </div>

      {isUser && (
        <div
          className="
            w-10
            h-10
            rounded-full
            bg-slate-700
            text-white
            flex
            items-center
            justify-center
            shrink-0
          "
        >
          👤
        </div>
      )}
    </div>
  );
}