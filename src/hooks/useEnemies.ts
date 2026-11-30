import { useState, useEffect, useCallback } from "react";
import { getRandomWord } from "@/lib/utils";

export type EnemyType = {
  id: string;
  word: string;
  x: number;
  duration: number;
};

const START_INTERVAL = 2400;
const MIN_INTERVAL = 600;
const DECAY = 0.98;
const FALL_DURATION = 8000;

export function useEnemies(isRunning = true) {
  const [enemies, setEnemies] = useState<EnemyType[]>([]);

  const spawnEnemy = useCallback(() => {
    setEnemies((prev) => [
      ...prev,
      { id: crypto.randomUUID(), word: getRandomWord(), x: Math.random() * 95, duration: FALL_DURATION },
    ]);
  }, []);

  const removeEnemy = useCallback((id: string) => {
    setEnemies((prev) => prev.filter((enemy) => enemy.id !== id));
  }, []);

  function killEnemy(word: string) {
    const hit = enemies.find((enemy) => enemy.word === word);
    if (!hit) return false;
    removeEnemy(hit.id);
    return true;
  }

  const clearEnemies = useCallback(() => {
    setEnemies([]);
  },[])

  useEffect(() => {
    if(!isRunning) return;

    let interval = START_INTERVAL;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      spawnEnemy();
      interval = Math.max(MIN_INTERVAL, interval * DECAY);
      timeout = setTimeout(tick, interval);
    };

    timeout = setTimeout(tick, interval);
    return () => clearTimeout(timeout);
  }, [isRunning, spawnEnemy]);

  return { enemies, spawnEnemy, killEnemy, removeEnemy, clearEnemies };
}
