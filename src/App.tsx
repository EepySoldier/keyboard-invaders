import Enemy from "@/components/Enemy";
import AttackField from "@/components/AttackField";
import { useTypedWord } from "@/hooks/useTypedWord";
import { useEnemies } from "@/hooks/useEnemies";
import { useState } from "react";
import { getWordScore } from "@/lib/utils";

const MAX_HEALTH = 100;

export default function App() {
  const [score, setScore] = useState<number>(0);

  const [health, setHealth] = useState<number>(MAX_HEALTH);
  const isRunning = health > 0;

  const { enemies, killEnemy, removeEnemy, clearEnemies } =
    useEnemies(isRunning);

  const handleWord = (word: string) => {
    if (!isRunning) return false;
    const killed = killEnemy(word);
    if (killed) setScore((s) => s + getWordScore(word));
    return killed;
  };

  const [typedWord] = useTypedWord({ onWord: handleWord, isRunning });

  const handleReachBottom = (id: string, enemyWord: string) => {
    removeEnemy(id);
    setHealth((health) => Math.max(0, health - enemyWord.length));
  };

  const handleGameRestart = () => {
    clearEnemies();
    setHealth(MAX_HEALTH);
  };

  return (
    <main className="game">
      <div className="hud">
        <span>Health: {health}</span>
        <span>Score: {score}</span>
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
        <AttackField word={typedWord} />
      </div>

      {!isRunning && (
        <div className="game-over">
          Game Over <span className="text-5xl">final score: {score}</span>
          <button
            className="hover:cursor-pointer bg-slate-800 p-2"
            onClick={handleGameRestart}
          >
            TRY AGAIN
          </button>{" "}
        </div>
      )}
    </main>
  );
}
