type Props = {
  word: string;
  x: number;
  duration: number;
  onReachBottom: () => void;
};

export default function Enemy({ word, x, duration, onReachBottom }: Props) {
  return (
    <div
      className="enemy"
      style={{
        left: `${x}%`,
        animation: `fall ${duration}ms linear forwards`,
      }}
      onAnimationEnd={onReachBottom}
    >
      {word}
    </div>
  );
}
