import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import { supabase } from "../lib/supabase";



export default async function Home() {
  const { data: companies, error } = await supabase
    .from("companies")
    .select("*")
    .limit(3);

  if (error) {
    console.error(error);
  }

  return (
    <>
      <Header />

      <main className="min-h-screen bg-white text-slate-900">

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* 左側 */}
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                就活で何をしたらいいか
                <br />
                分からない
                <span className="text-indigo-600">
                  あなたへ
                </span>
              </h1>

              <p className="mt-8 text-xl text-slate-600">
                AIとの対話から、
                あなたの価値観や興味を整理し、
                あなたに合った企業との出会いをサポートします。
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="/chat"
                  className="
                    bg-indigo-600
                    hover:bg-indigo-700
                    text-white
                    px-8
                    py-4
                    rounded-2xl
                    font-semibold
                    transition
                  "
                >
                  AIと話してみる
                </Link>

                <Link
                  href="/companies"
                  className="
                    border
                    border-slate-300
                    px-8
                    py-4
                    rounded-2xl
                    hover:bg-slate-50
                    transition
                  "
                >
                  企業一覧を見る
                </Link>

              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-slate-500">
                <span>✅ 登録不要</span>
                <span>✅ AI企業提案</span>
                <span>✅ 50社掲載</span>
              </div>
            </div>

            {/* 右側画像 */}
            <div className="flex justify-center">

              <Image
                src="/images/hero-illustration.jpg"
                alt="Hero Illustration"
                width={550}
                height={450}
                priority
                className="rounded-3xl object-contain"
              />

            </div>
          </div>
        </section>

        {/* 注目企業 */}
        <section className="bg-slate-50 py-20">
          <div className="max-w-7xl mx-auto px-8">

            <div className="flex justify-between items-center mb-10">

              <h2 className="text-4xl font-bold">
                注目企業
              </h2>

              <Link
                href="/companies"
                className="text-indigo-600 hover:underline"
              >
                すべて見る →
              </Link>

            </div>

            <div className="grid md:grid-cols-3 gap-8">

              {companies?.map((company) => (
                <div
                  key={company.id}
                  className="
                    bg-white
                    rounded-3xl
                    border
                    border-slate-200
                    shadow-sm
                    hover:shadow-lg
                    transition
                    p-6
                  "
                >

                  <span
                    className="
                      inline-block
                      bg-indigo-100
                      text-indigo-700
                      px-3
                      py-1
                      rounded-full
                      text-sm
                    "
                  >
                    {company.industry}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold">
                    {company.name}
                  </h3>

                  <p className="mt-4 text-slate-600 line-clamp-3">
                    {company.business_description}
                  </p>

                  <Link
                    href={`/companies/${company.id}`}
                    className="
                      mt-5
                      inline-block
                      text-indigo-600
                      font-semibold
                    "
                  >
                    詳細を見る →
                  </Link>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* サービス説明 */}
        <section className="py-20">

          <div className="max-w-7xl mx-auto px-8">

            <h2 className="text-center text-4xl font-bold mb-16">
              このサービスでできること
            </h2>

            <div className="grid md:grid-cols-3 gap-12">

              <div className="text-center">
                <div className="text-5xl mb-4">💬</div>

                <h3 className="text-2xl font-bold mb-3">
                  AIと対話して自己理解
                </h3>

                <p className="text-slate-600">
                  AIとの対話から価値観や興味を整理します。
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl mb-4">🏢</div>

                <h3 className="text-2xl font-bold mb-3">
                  あなたに合う企業を提案
                </h3>

                <p className="text-slate-600">
                  AIが企業情報を分析し、
                  最適な企業を提案します。
                </p>
              </div>

              <div className="text-center">
                <div className="text-5xl mb-4">🧭</div>

                <h3 className="text-2xl font-bold mb-3">
                  新しい業界に出会える
                </h3>

                <p className="text-slate-600">
                  知らなかった業界や企業との出会いをサポートします。
                </p>
              </div>

            </div>
          </div>

        </section>

        {/* Footer */}
        <footer className="py-16 text-center text-slate-500">

          <p className="text-2xl mb-3">
            知らなかった自分に、出会える。
          </p>

          <p>
            AIが、あなたの就活の第一歩をサポートします。
          </p>

        </footer>

      </main>
    </>
  );
}