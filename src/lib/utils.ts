import { easyWords, mediumWords, hardWords } from "@/dictionary";

const pick = (list: string[]) => list[Math.floor(Math.random() * list.length)];

export function getDifficultyWeights(progress: number) {
  const p = Math.min(1, Math.max(0, progress));
  return {
    easy: Math.max(0, 1 - 2 * p),
    medium: p < 0.5 ? 2 * p : 2 - 2 * p,
    hard: Math.max(0, 2 * p - 1),
  };
}

export const getRandomWord = (progress = 0): string => {
  const { easy, medium } = getDifficultyWeights(progress);
  const r = Math.random();
  if (r < easy) return pick(easyWords);
  if (r < easy + medium) return pick(mediumWords);
  return pick(hardWords);
};

export const getWordScore = (word: string) => word.length;
