"use client";

import { useState, useEffect, useRef } from "react";

import ChatInput from "@/components/ChatInput";
import ChatArea from "@/components/ChatArea";
import ProgressBar from "@/components/ProgressBar";
import AnalysisStatus from "@/components/AnalysisStatus";
import { useRouter } from "next/navigation";

type Message = {
  role: "user" | "assistant";
  content: string;
  type?: "chat" | "analysis";
};

type Progress = {
  interests: boolean;
  strengths: boolean;
  values: boolean;
  workStyle: boolean;
  companyCriteria: boolean;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "こんにちは。\n\n私はAIキャリアアドバイザーです。\nあなたの価値観や強みを分析し、最適な企業をご提案します。\n\nまずは学生生活で楽しかったことを教えてください。",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysisCompleted,setAnalysisCompleted] = useState(false);
  const [menuOpen, setMenuOpen] =useState(false);

  const [progress, setProgress] =
    useState<Progress>({
      interests: false,
      strengths: false,
      values: false,
      workStyle: false,
      companyCriteria: false,
    });

  const [analysisReady, setAnalysisReady] =
    useState(false);

const [analyzing, setAnalyzing] =
  useState(false);
  
  const router = useRouter();

  const bottomRef =
    useRef<HTMLDivElement>(null);

  const progressPercent =
    (Object.values(progress)
      .filter(Boolean).length /
      5) *
    100;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(
      "chat-history",
      JSON.stringify(messages)
    );
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(
      "career-progress",
      JSON.stringify(progress)
    );
  }, [progress]);

  useEffect(() => {
  const history =
    localStorage.getItem(
      "chat-history"
    );

  if (history) {
    setMessages(JSON.parse(history));
  }

  const savedProgress =
    localStorage.getItem(
      "career-progress"
    );

  if (savedProgress) {
    setProgress(
      JSON.parse(savedProgress)
    );
  }

  const savedAnalysis =
    localStorage.getItem(
      "analysis-result"
    );

  const completed =
  localStorage.getItem(
    "analysis-completed"
  );

if (completed === "true") {
  setAnalysisCompleted(true);
}

}, []);

  const createNewChat = () => {
  localStorage.removeItem(
    "chat-history"
  );

  localStorage.removeItem(
    "career-progress"
  );

  localStorage.removeItem(
    "analysis-result"
  );

  localStorage.removeItem(
  "analysis-completed"
  );

  setAnalysisReady(false);
  setAnalysisCompleted(false);

  setProgress({
    interests: false,
    strengths: false,
    values: false,
    workStyle: false,
    companyCriteria: false,
  });

  setMessages([
    {
      role: "assistant",
      content:
        "こんにちは。\n\n私はAIキャリアアドバイザーです。\nあなたの価値観や強みを分析し、最適な企業をご提案します。\n\nまずは学生生活で一番力を入れたことを教えてください。",
    },
  ]);
};

const handleAnalyze = async () => {
  try {
    setAnalyzing(true);

    const response = await fetch(
      "/api/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          messages,
        }),
      }
    );

    const result =
      await response.json();

    console.log(
      "Analysis Result"
    );

    console.log(result);

localStorage.setItem(
  "analysis-result",
  JSON.stringify(result)
);

setAnalysisCompleted(true);

localStorage.setItem(
  "analysis-completed",
  "true"
);

router.push(
  "/recommendations"
);
  } catch (error) {
    console.error(error);
  } finally {
    setAnalyzing(false);
  }
};

  const handleSend = async () => {
    if (!input.trim()) return;

    const currentInput = input;

    const userMessage: Message = {
      role: "user",
      content: currentInput,
    };

    const updatedMessages = [
      ...messages,
      userMessage,
    ];

    setMessages(updatedMessages);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            messages:
              updatedMessages,
          }),
        }
      );

      const data =
        await response.json();

      if (data.progress) {
        setProgress(data.progress);
      }

      if (
        data.analysisReady !==
        undefined
      ) {
        setAnalysisReady(
          data.analysisReady
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.message,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "AIサーバーとの通信に失敗しました。",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="h-screen flex bg-slate-50">

      {menuOpen && (
      <div
        className="fixed inset-0 bg-black/30 z-40"
        onClick={() => setMenuOpen(false)
        }
      />
    )}

    {menuOpen && (
  <div
    className="fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 p-6">
    <button
      onClick={() =>
        setMenuOpen(false)
      }
      className="mb-6"
    >
      ✕
    </button>
  </div>
)}

<aside
  className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col p-4">
  <button
    onClick={createNewChat}
    className="bg-indigo-600 text-white py-3 rounded-xl mb-4">
    ＋ 新しい相談
  </button>

  <button
    onClick={() =>
      router.push("/recommendations")
    }
    className="text-left px-4 py-3 rounded-xl hover:bg-slate-100">
    🏢 おすすめ企業
  </button>

  <button
    onClick={() =>
      router.push("/profile")
    }
    className="text-left px-4 py-3 rounded-xl hover:bg-slate-100">
    👤 あなたの分析
  </button>
</aside>

      <section className="flex-1 flex flex-col overflow-hidden">

        <div className="bg-white border-b border-slate-200 px-4 py-4">
          <div className="flex items-center gap-4">

  <button
    onClick={() =>
      setMenuOpen(!menuOpen)
    }
    className="md:hidden text-2xl font-bold text-slate-700"> 
    ☰
  </button>

  <h1 className="text-3xl font-bold">
    AIキャリア相談
  </h1>

</div>

          <p className="text-slate-500 mt-1">
            AIとの対話を通じて価値観を分析します
          </p>
        </div>

        <ProgressBar
          progressPercent={
            progressPercent
          }
        />

        <div className="bg-white px-4 py-4 border-b border-slate-100">
  <AnalysisStatus
    progress={progress}
  />
</div>

<div
  className="flex-1 overflow-y-auto px-5 py-6"
>
        <ChatArea
  messages={messages}
  loading={loading}
  bottomRef={bottomRef}
/>
</div>

{analysisReady && (
  <div className="px-8 py-4">
    <div className="bg-green-50 border border-green-300 rounded-xl p-4">
      <p className="font-semibold text-green-700">
        ✅ 分析に必要な情報が集まりました
      </p>

      <button
        onClick={handleAnalyze}
        disabled={analyzing}
        className="mt-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl disabled:opacity-50"
      >
        {analyzing
          ? "分析中..."
          : "価値観分析を開始"}
      </button>
    </div>
  </div>
)}
        <div className="bg-white border-t border-slate-200 p-4 py3 sticky bottom-0">
          <div className="max-w-4xl mx-auto">
            <ChatInput
              value={input}
              onChange={setInput}
              onSend={handleSend}
            />
          </div>
        </div>

      </section>

    </main>
  );
}