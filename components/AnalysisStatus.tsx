type Props = {
  progress: {
    interests: boolean;
    strengths: boolean;
    values: boolean;
    workStyle: boolean;
    companyCriteria: boolean;
  };
};

export default function AnalysisStatus({
  progress,
}: Props) {
  return (
    <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
      <div>
        {progress.interests ? "✅" : "⬜"} 興味関心
      </div>

      <div>
        {progress.strengths ? "✅" : "⬜"} 強み
      </div>

      <div>
        {progress.values ? "✅" : "⬜"} 価値観
      </div>

      <div>
        {progress.workStyle ? "✅" : "⬜"} 理想の働き方
      </div>

      <div>
        {progress.companyCriteria
          ? "✅"
          : "⬜"} 企業選びの軸
      </div>
    </div>
  );
}