import { useRef } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
};

export default function ChatInput({
  value,
  onChange,
  onSend,
}: Props) {
  const textareaRef =
    useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    onSend();

    if (textareaRef.current) {
      textareaRef.current.style.height =
        "56px";
    }
  };

  return (
    <div className="flex gap-3 items-end">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        onInput={(e) => {
          const target =
            e.target as HTMLTextAreaElement;

          target.style.height = "auto";
          target.style.height =
            `${target.scrollHeight}px`;
        }}
        onKeyDown={(e) => {
          if (
            e.key === "Enter" &&
            !e.shiftKey
          ) {
            e.preventDefault();
            handleSend();
          }
        }}
        rows={1}
        placeholder="メッセージを入力..."
        className="
          flex-1
          resize-none
          rounded-2xl
          border
          border-slate-300
          px-4
          py-4
          min-h-[56px]
          max-h-[200px]
          overflow-y-auto
          bg-white
        "
      />

      <button
        onClick={handleSend}
        className="
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-6
          h-[56px]
          rounded-2xl
          font-semibold
        "
      >
        送信
      </button>
    </div>
  );
}