import { useEffect, useEffectEvent, useState } from "react";
import { MAX_WORD_LENGTH } from "@/dictionary";

export function useTypedWord(onWord: (word: string) => boolean) {
  const [typedWord, setTypedWord] = useState("");

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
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
