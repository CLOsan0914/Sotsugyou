type Props = {
  progressPercent: number;
};

export default function ProgressBar({
  progressPercent,
}: Props) {
  return (
    <div className="bg-white border-b border-slate-100 px-8 py-4">
      <div className="flex justify-between mb-2">
        <span className="font-semibold">
          価値観分析の進捗
        </span>

        <span>
          {Math.round(progressPercent)}%
        </span>
      </div>

      <div className="w-full h-3 bg-slate-200 rounded-full">
        <div
          className="
            h-3
            bg-indigo-600
            rounded-full
            transition-all
          "
          style={{
            width: `${progressPercent}%`,
          }}
        />
      </div>
    </div>
  );
}