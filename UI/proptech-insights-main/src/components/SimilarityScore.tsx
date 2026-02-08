import { useEffect, useState } from "react";

interface SimilarityScoreProps {
  score: number;
  animated?: boolean;
}

const SimilarityScore = ({ score, animated = true }: SimilarityScoreProps) => {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);
  const percentage = Math.round(score * 100);

  useEffect(() => {
    if (!animated) return;

    const duration = 1000;
    const steps = 60;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score, animated]);

  const displayPercentage = Math.round(displayScore);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Độ tương đồng với bất động sản đã chọn
        </span>
        <span className="text-lg font-bold gradient-text font-display">
          {displayPercentage}%
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-secondary/50 overflow-hidden">
        <div
          className="h-full rounded-full progress-bar-fill transition-all duration-300 ease-out"
          style={{ width: `${displayPercentage}%` }}
        />
      </div>
    </div>
  );
};

export default SimilarityScore;
