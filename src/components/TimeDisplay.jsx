import { formatTime, formatCs } from '../utils/time';

export default function TimeDisplay({ ms, running = false, finished = false }) {
  const colorClass = finished
    ? 'from-red-400 to-red-600'
    : running
    ? 'from-indigo-300 to-indigo-500'
    : 'from-zinc-200 to-zinc-500';

  const statusLabel = finished
    ? '🎉 Done!'
    : running
    ? 'Running'
    : ms > 0
    ? 'Paused'
    : 'Ready';

  const dotClass = finished
    ? 'bg-red-500 shadow-red-500/50'
    : running
    ? 'bg-indigo-500 shadow-indigo-500/50 animate-pulse'
    : 'bg-zinc-600';

  return (
    <div className="text-center mb-8">
      {/* Main time */}
      <span
        className={`font-mono text-7xl font-bold tracking-tight bg-gradient-to-br ${colorClass} bg-clip-text text-transparent`}
      >
        {formatTime(ms)}
      </span>

      {/* Centiseconds */}
      <span className="block font-mono text-xl text-zinc-600 mt-1">
        {formatCs(ms)}
      </span>

      {/* Status badge */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        <span className={`w-1.5 h-1.5 rounded-full shadow-md ${dotClass}`} />
        <span className="text-xs font-semibold text-zinc-500 tracking-widest uppercase">
          {statusLabel}
        </span>
      </div>
    </div>
  );
}
