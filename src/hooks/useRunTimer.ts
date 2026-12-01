import { useEffect, useState } from "react";

export function useRunTimer(isActive: boolean) {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      setElapsedMs((t) => t + delta);
    }, 250);

    return () => clearInterval(id);
  }, [isActive]);

  const reset = () => setElapsedMs(0);

  return [elapsedMs, reset] as const;
}
