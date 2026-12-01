import { useEffect, useEffectEvent, useState } from "react";
import { MAX_WORD_LENGTH } from "@/dictionary";

type Props = {
  onWord: (word: string) => boolean;
  isRunning: boolean;
};

export function useTypedWord({ onWord, isRunning }: Props) {
  const [typedWord, setTypedWord] = useState("");

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (!isRunning) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "Backspace") {
      setTypedWord((prev) => prev.slice(0, -1));
    } else if (/^[a-z]$/i.test(e.key) && typedWord.length < MAX_WORD_LENGTH) {
      const next = typedWord + e.key.toLowerCase();
      setTypedWord(onWord(next) ? "" : next);
    }
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKeyDown(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return [typedWord, setTypedWord] as const;
}
