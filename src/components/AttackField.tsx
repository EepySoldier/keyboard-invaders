import { MAX_WORD_LENGTH } from "@/dictionary";

export default function AttackField({ word }: { word: string }) {
  return (
    <div className="attack-field" style={{ width: `${MAX_WORD_LENGTH}ch` }}>
      {[...word].map((letter, i) => (
        <span key={i}>{letter}</span>
      ))}
    </div>
  );
}
