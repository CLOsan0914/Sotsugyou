export default function LoadingMessage() {
  return (
    <div className="flex items-start gap-3">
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
        "
      >
        🤖
      </div>

      <div className="bg-slate-100 rounded-2xl px-5 py-4">
        AIが考えています...
      </div>
    </div>
  );
}
