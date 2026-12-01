import { MAX_WORD_LENGTH } from "@/dictionary";

type Props = { word: string; isWrong: boolean };

export default function AttackField({ word, isWrong }: Props) {
  return (
    <div
      className={`attack-field ${isWrong ? "wrong" : ""}`}
      style={{ width: `${MAX_WORD_LENGTH}ch` }}
    >
      <span key={word} className="typed">
        {[...word].map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </span>
    </div>
  );
}
