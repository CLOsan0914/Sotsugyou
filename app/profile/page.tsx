"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [analysis, setAnalysis] =
    useState<any>(null);

  const router = useRouter();

  useEffect(() => {
    const saved =
      localStorage.getItem(
        "analysis-result"
      );

    if (saved) {
      const parsed =
        JSON.parse(saved);

      console.log(
        "analysis-result"
      );
      console.log(parsed);

      setAnalysis(parsed);
    }
  }, []);

  if (!analysis) {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="max-w-5xl mx-auto p-8">
          <h1 className="text-4xl font-bold mb-8">
            あなたの分析
          </h1>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            分析結果がありません
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      <div className="max-w-5xl mx-auto p-8">

        <button
          onClick={() =>
            router.push("/chat")
          }
          className="
            mb-6
            px-5
            py-3
            bg-white
            border
            rounded-xl
            hover:bg-slate-50
          "
        >
          ← チャットへ戻る
        </button>

        <h1 className="text-4xl font-bold mb-8">
          あなたの分析
        </h1>

        <div
          className="
            bg-white
            rounded-2xl
            shadow-sm
            border
            p-6
          "
        >

          <h2
            className="
              text-xl
              font-bold
              mb-4
            "
          >
            保存されている分析結果
          </h2>

          <pre
            className="
              whitespace-pre-wrap
              text-sm
              bg-slate-50
              p-4
              rounded-xl
              overflow-x-auto
            "
          >
            {JSON.stringify(
              analysis,
              null,
              2
            )}
          </pre>

        </div>

      </div>

    </main>
  );
}