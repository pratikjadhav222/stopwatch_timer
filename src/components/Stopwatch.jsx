import { useState, useEffect, useRef, useCallback } from 'react';
import TimeDisplay from './TimeDisplay';
import Controls, { Btn } from './Controls';
import { formatTime, formatCs } from '../utils/time';

function LapList({ laps }) {
  if (laps.length === 0) return null;

  const fastest = laps.length > 1 ? Math.min(...laps) : null;
  const slowest = laps.length > 1 ? Math.max(...laps) : null;

  return (
    <div className="mt-6 border-t border-zinc-800 pt-5">
      <p className="text-xs font-semibold text-zinc-600 tracking-widest uppercase mb-3">
        Laps ({laps.length})
      </p>
      <div className="flex flex-col gap-2 max-h-44 overflow-y-auto pr-1">
        {laps.map((lapMs, i) => {
          const num = laps.length - i;
          const isFastest = lapMs === fastest;
          const isSlowest = lapMs === slowest;

          return (
            <div
              key={num}
              className="flex justify-between items-center px-4 py-2.5 bg-zinc-900 rounded-xl border border-zinc-800"
            >
              <span className="text-xs text-zinc-500 font-medium">Lap {num}</span>
              <span
                className={`font-mono text-sm font-bold ${
                  isFastest
                    ? 'text-emerald-400'
                    : isSlowest
                    ? 'text-red-400'
                    : 'text-indigo-300'
                }`}
              >
                {formatTime(lapMs)}{formatCs(lapMs)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Stopwatch() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const startRef = useRef(null);
  const rafRef = useRef(null);

  const tick = useCallback(() => {
    setElapsed(Date.now() - startRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const start = () => {
    startRef.current = Date.now() - elapsed;
    setRunning(true);
    rafRef.current = requestAnimationFrame(tick);
  };

  const pause = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
  };

  const reset = () => {
    cancelAnimationFrame(rafRef.current);
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  const lap = () => {
    if (running) setLaps(prev => [elapsed, ...prev]);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 shadow-2xl">
      <TimeDisplay ms={elapsed} running={running} />

      <Controls>
        {!running ? (
          <Btn variant="primary" onClick={start}>
            {elapsed === 0 ? '▶  Start' : '▶  Resume'}
          </Btn>
        ) : (
          <Btn variant="secondary" onClick={pause}>⏸  Pause</Btn>
        )}
        <Btn variant="secondary" onClick={lap} disabled={!running}>
          ⏱  Lap
        </Btn>
        <Btn variant="danger" onClick={reset} disabled={elapsed === 0}>
          ↺  Reset
        </Btn>
      </Controls>

      <LapList laps={laps} />
    </div>
  );
}
