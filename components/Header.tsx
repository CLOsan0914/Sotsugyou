import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-20 px-8 flex items-center justify-between">
        
        {/* ロゴ */}
        <Link
          href="/"
          className="text-2xl font-bold text-indigo-600"
        >
          AI Job Matching
        </Link>

        {/* ナビゲーション */}
        <nav className="flex items-center gap-8">
          <Link
            href="/"
            className="text-slate-700 hover:text-indigo-600 transition"
          >
            ホーム
          </Link>

          <Link
            href="/companies"
            className="text-slate-700 hover:text-indigo-600 transition"
          >
            企業一覧
          </Link>

          <Link
            href="/chat"
            className="text-slate-700 hover:text-indigo-600 transition"
          >
            AIチャット
          </Link>
        </nav>

        {/* CTAボタン */}
        <Link
          href="/chat"
          className="
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            px-5
            py-3
            rounded-xl
            font-semibold
            transition
          "
        >
          AIと話してみる
        </Link>
      </div>
    </header>
  );
}