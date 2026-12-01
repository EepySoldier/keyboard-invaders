import Enemy from "@/components/Enemy";
import AttackField from "@/components/AttackField";
import { useTypedWord } from "@/hooks/useTypedWord";
import { useEnemies } from "@/hooks/useEnemies";
import { useState, useEffect, useEffectEvent } from "react";
import { getWordScore } from "@/lib/utils";
import { useRunTimer } from "@/hooks/useRunTimer";

const MAX_HEALTH = 100;

export default function App() {
  const [score, setScore] = useState<number>(0);

  const [health, setHealth] = useState<number>(MAX_HEALTH);
  const isRunning = health > 0;
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const isActive = isRunning && !isPaused;

  const [elapsedMs, resetTimer] = useRunTimer(isActive);

  const { enemies, killEnemy, removeEnemy, clearEnemies } = useEnemies(isActive);

  const handleWord = (word: string): boolean => {
    if (!isActive) return false;
    const killed = killEnemy(word);
    if (killed) setScore((s) => s + getWordScore(word));
    return killed;
  };

  const [typedWord, setTypedWord] = useTypedWord({
    onWord: handleWord,
    isRunning: isActive,
  });

  const handleReachBottom = (id: string, enemyWord: string) => {
    removeEnemy(id);
    setHealth((health) => Math.max(0, health - enemyWord.length));
  };

  const formatTime = (ms: number) => {
    const total = Math.floor(ms / 1000);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const handleGameRestart = () => {
    clearEnemies();
    setHealth(MAX_HEALTH);
    setScore(0);
    resetTimer();
    setTypedWord("");
    setIsPaused(false);
  };

  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.repeat || !isRunning) return;

    if (e.key === "Escape") {
      setIsPaused((p) => !p);
    } else if (isPaused && e.key.toLowerCase() === "r" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      handleGameRestart();
    }
  });

  useEffect(() => {
    const listener = (e: KeyboardEvent) => onKeyDown(e);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const isWrong =
    typedWord.length > 0 && !enemies.some((e) => e.word.toLowerCase().startsWith(typedWord));

  return (
    <main className={`game ${isPaused ? "paused" : ""}`}>
      <div className="hud">
        <span>Health: {health}</span>
        <div className="hud-right">
          <span>Score: {score}</span>
          <span>Time: {formatTime(elapsedMs)}</span>
        </div>
      </div>

      {enemies.map((enemy) => (
        <Enemy
          key={enemy.id}
          word={enemy.word}
          x={enemy.x}
          duration={enemy.duration}
          onReachBottom={() => handleReachBottom(enemy.id, enemy.word)}
        />
      ))}

      <div className="attack">
        <AttackField word={typedWord} isWrong={isWrong} />
      </div>

      {isPaused && (
        <div className="pause">
          Paused
          <span className="hint">Press R to restart</span>
        </div>
      )}

      {!isRunning && (
        <div className="game-over">
          Game Over <span className="score">final score: {score}</span>
          <button className="btn" onClick={handleGameRestart}>
            TRY AGAIN
          </button>{" "}
        </div>
      )}
    </main>
  );
}
