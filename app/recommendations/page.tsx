"use client";

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";
import { rankCompanies } from "@/lib/matching";

export default function RecommendationsPage() {
    const [ranking, setRanking] =
        useState<any[]>([]);

    const [userValues, setUserValues] =
        useState<string[]>([]);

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

            console.log(
                "savedAnalysis"
            );
            console.log(
                savedAnalysis
            );

            if (!savedAnalysis) {
                return;
            }


            const analysis =
                JSON.parse(savedAnalysis);

            console.log(
                "analysis"
            );
            console.log(
                analysis
            );

            const values =
                analysis?.profile?.values || [];

            setUserValues(values);

            console.log(
                "userValues"
            );
            console.log(
                userValues
            );

            const { data: companies, error } =
                await supabase
                    .from("companies")
                    .select("*");

            console.log(
                "companies"
            );
            console.log(
                companies
            );

            if (error) {
                console.error(error);
                return;
            }

            if (!companies) {
                return;
            }

            const safeCompanies =
                companies.map(
                    (company) => ({
                        ...company,
                        features:
                            company.features ||
                            [],
                    })
                );

            const result =
                rankCompanies(
                    safeCompanies,
                    values
                );

            console.log(
                "ranking"
            );

            console.log(
                result
            );

            setRanking(
                result.slice(0, 5)
            );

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
        <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100">
            
  <div className="max-w-6xl mx-auto px-6 py-12">
    

            <h1 className="text-5xl font-extrabold text-slate-900 mb-3">
                おすすめ企業ランキング
            </h1>

            <p className="text-lg text-slate-500 mb-10">
                AIが価値観分析から
                あなたに合う企業を推薦しました
            </p>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-10">
                <p className="font-semibold mb-3">
                    あなたの価値観
                </p>

                <div className="flex flex-wrap gap-2">

                    {userValues.map(
                        (value) => (
                            <span
                                key={value}
                                className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-5 py-2rounded-full font-medium">
                                {value}
                            </span>
                        )
                    )}

                </div>
            </div>

            {ranking.length === 0 && (
                <div className="bg-yellow-50 border p-4 rounded-xl">
                    ランキングデータがありません
                </div>
            )}

            <div className="space-y-6">

                {ranking.map(
                    (
                        company,
                        index
                    ) => (
                        <div
                            key={company.id}
                            className="rounded-3xl p-8 shadow-md border transition-all duration-300 hover:shadow-xl">
                            <div className="flex flex-col gap-3">

                                <h2 className="text-2xl font-bol leading-tight text-slate-900">
                                    {index === 0 && "🥇 "}
                                    {index === 1 && "🥈 "}
                                    {index === 2 && "🥉 "}

                                    {index + 1}位
                                    {" "}
                                    {company.name}
                                </h2>
                                 <p className="text-slate-500 mt-2">
                                    {company.industry}
                                 </p>
                                 
                                <span
                                    className="w-fit bg-indigo-600 text-white px-5 py-3 rounded-2xl font-bold"
                                >
                                    適合度 {company.score}%
                                </span>

                            </div>

                            <p className="mt-4 text-slate-600">
                                一致した価値観
                            </p>

                            <ul className="mt-4 space-y-2 text-slate-600">

                                {company.matchedFeatures.map(
                                    (
                                        feature: string
                                    ) => (
                                        <li key={feature}>
                                            ✅ {feature}
                                            を重視する価値観と一致
                                        </li>
                                    )
                                )}

                            </ul>

                            <div className="flex flex-wrap gap-2 mt-3">

                                {company.matchedFeatures?.map(
                                    (
                                        feature: string
                                    ) => (
                                        <span
                                            key={feature}
                                            className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-full font-medium">
                                            {feature}
                                        </span>
                                    )
                                )}

                            </div>

                        </div>
                    )
                )}

            </div>
        </div>      
        </main>
    );
}