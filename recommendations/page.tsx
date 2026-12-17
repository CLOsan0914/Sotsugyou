"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";
import { rankCompanies } from "@/lib/matching";

export default function RecommendationsPage() {
  const [ranking, setRanking] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadRanking();
  }, []);

  const loadRanking = async () => {
    try {
      const savedAnalysis =
        localStorage.getItem(
          "analysis-result"
        );

      if (!savedAnalysis) return;

      const analysis =
        JSON.parse(savedAnalysis);

      const userValues =
        analysis.profile.values;

      const { data: companies } =
        await supabase
          .from("companies")
          .select("*");

      if (!companies) return;

      const result =
        rankCompanies(
          companies,
          userValues
        );

      setRanking(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-10">
        読み込み中...
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        おすすめ企業ランキング
      </h1>

      <div className="space-y-6">

        {ranking.map(
          (company, index) => (
            <div
              key={company.id}
              className="
                bg-white
                border
                rounded-xl
                p-6
              "
            >
              <div className="flex justify-between">

                <h2 className="text-2xl font-bold">

                  {index + 1}位

                  {" "}

                  {company.name}

                </h2>

                <span className="
                  text-xl
                  font-bold
                  text-indigo-600
                ">
                  {company.score}%
                </span>

              </div>

              <p className="mt-4 text-slate-600">
                一致した価値観
              </p>

              <div className="flex flex-wrap gap-2 mt-3">

                {company.matchedFeatures.map(
                  (
                    feature: string
                  ) => (
                    <span
                      key={feature}
                      className="
                        bg-indigo-100
                        text-indigo-700
                        px-3
                        py-1
                        rounded-full
                      "
                    >
                      {feature}
                    </span>
                  )
                )}

              </div>

            </div>
          )
        )}

      </div>

    </main>
  );
}