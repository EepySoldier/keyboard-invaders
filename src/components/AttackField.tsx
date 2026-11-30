import { MAX_WORD_LENGTH } from "@/dictionary";

export default function AttackField({ word }: { word: string }) {
  return (
    <div
      className="min-h-6 border-b-2 font-mono uppercase text-center"
      style={{ width: `${MAX_WORD_LENGTH}ch` }}
    >
      {[...word].map((letter, i) => (
        <span key={i}>{letter}</span>
      ))}
    </div>
  );
}
