import { useState, useEffect, useRef, useCallback } from 'react';
import TimeDisplay from './TimeDisplay';
import Controls, { Btn } from './Controls';
import { pad, clamp } from '../utils/time';

const R = 68;
const CIRC = 2 * Math.PI * R;

function ProgressRing({ progress, finished }) {
  return (
    <svg width="160" height="160" className="block mx-auto mb-4">
      {/* Track */}
      <circle cx="80" cy="80" r={R} fill="none" stroke="#27272a" strokeWidth="8" />
      {/* Fill */}
      <circle
        cx="80" cy="80" r={R}
        fill="none"
        stroke={finished ? '#ef4444' : '#6366f1'}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={CIRC}
        strokeDashoffset={CIRC * (1 - progress)}
        transform="rotate(-90 80 80)"
        style={{ transition: 'stroke-dashoffset 0.1s linear, stroke 0.4s' }}
      />
    </svg>
  );
}

function TimeInput({ label, value, onChange, disabled }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <label className="text-xs text-zinc-600 font-semibold tracking-widest uppercase">
        {label}
      </label>
      <input
        type="number"
        min="0"
        max={label === 'HH' ? 99 : 59}
        value={pad(value)}
        onChange={onChange}
        disabled={disabled}
        className="w-16 text-center bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-200 font-mono text-2xl font-bold py-3 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
    </div>
  );
}

export default function Timer() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [remaining, setRemaining] = useState(null);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const endRef = useRef(null);
  const rafRef = useRef(null);

  const totalMs = (hours * 3600 + minutes * 60 + seconds) * 1000;

  const tick = useCallback(() => {
    const left = endRef.current - Date.now();
    if (left <= 0) {
      setRemaining(0);
      setRunning(false);
      setFinished(true);
      return;
    }
    setRemaining(left);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const start = () => {
    const ms = remaining !== null ? remaining : totalMs;
    if (ms <= 0) return;
    endRef.current = Date.now() + ms;
    setFinished(false);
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
    setRemaining(null);
    setFinished(false);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const display = remaining !== null ? remaining : totalMs;
  const progress = totalMs > 0 ? Math.max(0, display / totalMs) : 0;
  const inputsDisabled = running || remaining !== null;

  return (
    <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800 shadow-2xl">
      {/* Progress ring */}
      <ProgressRing progress={progress} finished={finished} />

      <TimeDisplay ms={display} running={running} finished={finished} />

      {/* Time inputs */}
      <div className="flex items-end justify-center gap-2 mb-8">
        <TimeInput
          label="HH" value={hours}
          onChange={e => setHours(clamp(e.target.value, 0, 99))}
          disabled={inputsDisabled}
        />
        <span className="text-3xl font-bold text-zinc-700 pb-3">:</span>
        <TimeInput
          label="MM" value={minutes}
          onChange={e => setMinutes(clamp(e.target.value, 0, 59))}
          disabled={inputsDisabled}
        />
        <span className="text-3xl font-bold text-zinc-700 pb-3">:</span>
        <TimeInput
          label="SS" value={seconds}
          onChange={e => setSeconds(clamp(e.target.value, 0, 59))}
          disabled={inputsDisabled}
        />
      </div>

      <Controls>
        {!running ? (
          <Btn
            variant="primary"
            onClick={start}
            disabled={display === 0 && !finished}
          >
            {remaining !== null && !finished ? '▶  Resume' : '▶  Start'}
          </Btn>
        ) : (
          <Btn variant="secondary" onClick={pause}>⏸  Pause</Btn>
        )}
        <Btn
          variant="danger"
          onClick={reset}
          disabled={remaining === null && !finished}
        >
          ↺  Reset
        </Btn>
      </Controls>
    </div>
  );
}
