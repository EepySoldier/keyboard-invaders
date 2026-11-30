import Enemy from "@/components/Enemy";
import AttackField from "@/components/AttackField";
import { useTypedWord } from "@/hooks/useTypedWord";
import { useEnemies } from "@/hooks/useEnemies";
import {useState} from "react";

export type EnemyType = {
  id: string;
  word: string;
};

const MAX_HEALTH = 3;

export default function App() {
    const [health, setHealth] = useState<number>(MAX_HEALTH);
    const isRunning = health > 0;

  const { enemies, killEnemy, removeEnemy } = useEnemies();
  const [typedWord] = useTypedWord(killEnemy);

  const handleReachBottom = (id:string) => {
      removeEnemy(id);
      setHealth((health) => Math.max(0, health - 1));
  }

  return (
      <main className="relative mx-auto my-auto w-full max-w-5xl h-150 overflow-hidden p-8 border-2">
          <div>Health: {health}</div>

          {enemies.map((enemy) => (
              <Enemy
                  key={enemy.id}
                  word={enemy.word}
                  x={enemy.x}
                  duration={enemy.duration}
                  onReachBottom={() => handleReachBottom(enemy.id)}
              />
          ))}

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <AttackField word={typedWord} />
          </div>

          {!isRunning && (
              <div className="absolute inset-0 grid place-items-center bg-black/60 text-white text-3xl">
                  Game Over
              </div>
          )}
      </main>
  );
}
